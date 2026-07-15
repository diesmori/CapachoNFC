import React, {useEffect, useState} from 'react';
import {View, TouchableOpacity, Text, TextInput} from 'react-native';
import NfcManager, {NfcTech} from 'react-native-nfc-manager';
import {useRoute, useIsFocused} from '@react-navigation/native';
import moment from 'moment';
import {styles} from './styles/black';

NfcManager.start();

const Scan = ({navigation}) => {
  const route = useRoute();
  const isFocused = useIsFocused();

  const [textoNFC, setTextoNFC] = useState(null);
  const [manualNFC, setManualNFC] = useState(null);
  const [capachoCount, setCapachoCount] = useState(0);
  const [scanTimestamp, setScanTimestamp] = useState(null);
  const [isManualScan, setIsManualScan] = useState(false);

  const handleGoBack = () => {
    // Detén el escaneo NFC
    NfcManager.cancelTechnologyRequest();
    // Navega de regreso al componente "Home"
    navigation.navigate('Home', {username: route.params.username});
  };

  const parseText = tag => {
    if (tag.ndefMessage) {
      const text = tag.ndefMessage[0].payload.reduce(
        (acc, byte) => acc + String.fromCharCode(byte),
        '',
      );
      return text.substr(text.length - 6);
    }
    return null;
  };

  const navigateToCheck = (response, now) => {
    // Navega hacia el componente "Check" y pasa los datos como parámetros
    navigation.navigate('Check', {
      textoNFC: response,
      scanTimestamp: now,
      latitude: route.params.latitude,
      longitude: route.params.longitude,
      username: route.params.username,
    });
  };

  const sendManualScan = () => {
    const now = Date.now();
    setScanTimestamp(now);
    setIsManualScan(false);
    setTextoNFC(manualNFC)
    NfcManager.cancelTechnologyRequest();
    navigateToCheck(manualNFC, now);
  };

  const readNdef = async () => {
    let response;

    try {
      // Solicita la tecnología NFC
      await NfcManager.requestTechnology(NfcTech.Ndef);
      // El objeto de etiqueta resuelto contendrá la propiedad `ndefMessage`
      const rawTag = await NfcManager.getTag();
      const tag = parseText(rawTag);
      response = tag;
      // Detén el escaneo NFC
      NfcManager.cancelTechnologyRequest();
    } catch (ex) {
      console.warn('Oops!', ex); //warn
    } finally {
      // Navega a "Check" cuando el escaneo es válido
      if (response) {
        const now = Date.now();
        setScanTimestamp(now);
        setTextoNFC(response);
        navigateToCheck(response, now);
      }
    }
  };

  useEffect(() => {
    // Llama a la función readNdef al inicio del componente
    if (isFocused) {
      console.log('FOCUS');
      readNdef();
      if (route.params.capacho_dia !== null) {
        getConteo(route.params.capacho_dia);
      }
    }
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      const interval = setInterval(() => {
        navigation.navigate('Check', {
          textoNFC: null,
          scanTimestamp: Date.now(),
          latitude: route.params.latitude,
          longitude: route.params.longitude,
          username: route.params.username,
        });
      }, 10 * 60 * 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [isFocused]);

  async function getConteo(myCapacho_dia) {
    try {
      const baseUrl =
        'https://procfu.com/widgets/code/d1b25ra654fab33c52d490hm';
      const queryParams = `?capacho_dia=${myCapacho_dia}`;
      const url = baseUrl + queryParams;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
      });

      if (response.ok) {
        const data = await response.text();
        if (isNaN(Number(data))) {
          setCapachoCount(data);
        } else {
          setCapachoCount(Number(data));
        }

        return true;
      } else {
        console.error('Error al recibir datos desde Podio.');
        return false;
      }
    } catch (error) {
      console.error('(Scan:111)Error en la solicitud a Podio:', error);
      return false;
    }
  }

  return (
    <View style={styles.containerScan}>
      <TouchableOpacity
        style={styles.smallButton} // Nuevo estilo para el botón pequeño
        onPress={handleGoBack}>
        <Text style={styles.smallButtonText}>Volver a Home</Text>
      </TouchableOpacity>
      {isManualScan ? (
        <View style={styles.manualContainer}>
          <TextInput
            style={[styles.input, {height: "80%"}]}
            value={manualNFC}
            onChangeText={text => setManualNFC(text)}
          />
          <TouchableOpacity style={styles.smallButton} onPress={sendManualScan}>
            <Text style={styles.smallButtonText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => setIsManualScan(true)}>
          <Text style={styles.smallButtonText}>Ingreso manual</Text>
        </TouchableOpacity>
      )}
      {route.params.status === 0 && (
        <Text style={styles.smallLabelSuccess}>Enviado</Text>
      )}
      {route.params.status === 1 && (
        <Text style={styles.smallLabelWarn}>En cola, sin señal</Text>
      )}
      {route.params.status === 2 && (
        <Text style={styles.smallLabelError}>Repetido</Text>
      )}
      {textoNFC && <Text style={styles.label}>Último capacho: {textoNFC}</Text>}
      {scanTimestamp && !route.params.isError && (
        <Text style={styles.label}>
          Última lectura: {moment.unix(scanTimestamp / 1000).format('HH:mm:ss')}
        </Text>
      )}
      <Text style={styles.label}>Conteo previo:</Text>
      <Text
        adjustsFontSizeToFit={true}
        numberOfLines={3}
        style={styles.countLabel}>
        {capachoCount}
      </Text>
      <Text style={styles.bigLabel2}>LISTO PARA ESCANEAR</Text>

      <TouchableOpacity style={styles.smallButton} onPress={readNdef}>
        <Text style={styles.smallButtonText}>Rehabilitar escaneo</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Scan;
