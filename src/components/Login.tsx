import React, {useState, useEffect} from 'react';
import {View, Text, TextInput, TouchableOpacity, Image} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import Geolocation from 'react-native-geolocation-service';
import NfcManager from 'react-native-nfc-manager';
import {storage} from '../../App';
import {styles} from './styles/black';

const Login = ({navigation}) => {
  const [username, setUsername] = useState('');
  const [signalStatus, setSignalStatus] = useState('Desconocido');
  const [nfcStatus, setNfcStatus] = useState('Desactivado');
  const [latitude, setLatitude] = useState(0);
  const [longitude, setLongitude] = useState(0);
  const [isGPSDisabled, setIsGPSDisabled] = useState(
    latitude === 0 && longitude === 0,
  );

  useEffect(() => {
    // Obtener último nombre guardado
    const hasUsername = storage.contains('username');
    if (hasUsername) {
      let lastUsername = storage.getString('username');
      if (lastUsername === undefined) {
        lastUsername = '';
      }
      setUsername(lastUsername);
    }

    // Obtener URL para postear y tiempo de cooldown
    getSettings();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      // Implementa lógica para verificar el estado NFC
      NfcManager.isEnabled().then(async response => {
        return setNfcStatus(response ? 'Activado' : 'Desactivado');
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    // Verifica la señal de telefonía y Wi-Fi utilizando NetInfo
    const checkSignalStatus = async () => {
      const netInfoState = await NetInfo.fetch();
      setSignalStatus(netInfoState.isConnected ? 'Conectado' : 'Desconectado');
    };
    const interval = setInterval(() => {
      checkSignalStatus();
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  // Función para obtener la ubicación actual y actualizarla
  const updateLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
      },
      error => {
        console.error(
          `Error al obtener la ubicación: ${error.code} - ${error.message}`,
        );
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  // Obtiene la ubicación inicial
  useEffect(() => {
    const interval = setInterval(() => {
      updateLocation();
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    // Verifica si Latitud y Longitud son iguales a 0 y actualiza el estado del botón
    setIsGPSDisabled(latitude === 0 && longitude === 0);
  }, [latitude, longitude]);

  const handleStartButtonPress = () => {
    storage.set('username', username);
    // Navega al componente "Home" y pasa el nombre de usuario como parámetro
    navigation.navigate('Home', {username});
  };

  async function getSettings() {
    try {
      const url =
        'https://workflow-automation.podio.com/podiofeed.php?c=8259&a=674277&f=6985';

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
      });

      if (response.ok) {
        let workUrl = '';
        let cooldown = 0;
        let delay = 0;
        const data = await response.json();
        // Obtener el objeto "Productivo"
        data.forEach(objeto => {
          if (objeto['nombre-config'] === 'Productivo') {
            workUrl = objeto.title;
            cooldown = objeto['segundos-control-scan-duplicado'];
            delay = objeto['segundos-scan-en-pantalla'];
            console.log(objeto);
          }
        });
        // Guardar datos en storage
        console.log(cooldown);
        console.log(delay);
        storage.set('workUrl', workUrl);
        storage.set('cooldown', Number(cooldown));
        storage.set('delay', Number(delay));
        console.log('Datos recibidos exitosamente: ' + workUrl);
        return true;
      } else {
        console.error('Error al recibir datos desde Podio.');
        return false;
      }
    } catch (error) {
      console.error('(Login:133)Error en la solicitud a Podio:', error);
      return false;
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.version}>v1.5.5</Text>
      <Image
        source={require('./img/Logo.png')} // Ruta de tu imagen
        style={styles.logo}
      />
      <Text style={styles.label}>Nombre de Usuario:</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={text => setUsername(text)}
      />
      <Text style={styles.label}>Señal: {signalStatus}</Text>
      <Text style={styles.label}>NFC: {nfcStatus}</Text>
      <Text style={styles.label}>
        GPS: {isGPSDisabled ? 'Desactivado o buscando...' : 'Activado'}
      </Text>
      <TouchableOpacity
        onPress={handleStartButtonPress}
        disabled={
          !(
            signalStatus === 'Conectado' &&
            nfcStatus === 'Activado' &&
            !isGPSDisabled &&
            username.length > 5
          )
        }
        style={
          !(
            signalStatus === 'Conectado' &&
            nfcStatus === 'Activado' &&
            !isGPSDisabled &&
            username.length > 5
          )
            ? styles.smallButton
            : styles.startButton
        } // Aplica el estilo al botón
      >
        <Text style={styles.startButtonText}>Comenzar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;
