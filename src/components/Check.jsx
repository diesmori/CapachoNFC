import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Platform} from 'react-native';
import {storage} from '../../App';
import moment from 'moment';
import {styles} from './styles/black';

// Status:
//0: OK: registrando datos.
//1: Sin señal: registrado pero sin señal.
//2: Repetido: Local o remoto.

const Check = ({route, navigation}) => {
  const {textoNFC, scanTimestamp, latitude, longitude, username} = route.params;
  const [isError, setIsError] = useState(false);
  const [status, setStatus] = useState(0);
  const [labelText, setLabelText] = useState('Datos registrados');

  const handleGoBack = () => {
    navigation.navigate('Home', {username});
  };

  useEffect(() => {
    //Procesar según textoNFC es null o no
    if (textoNFC !== null) {
      let os = 'And_';
      if (Platform.OS === 'ios') {
        os = 'iOS_';
      }
      // Paquetiza el escaneo reciente
      const latLon = latitude + ',' + longitude;
      const newPaquete = {
        id_cosecha: textoNFC,
        nombre_capturador: os + username,
        time_stamp: scanTimestamp,
        temp_localiz: latLon,
        id_capturador: storage.getNumber('id_capturador'),
      };
      // Obtener arreglo de paquetes
      let rawPaquetes = storage.getString('paquetes');
      if (rawPaquetes === undefined) {
        rawPaquetes = JSON.stringify([]);
      }
      const paquetes = JSON.parse(rawPaquetes);

      // Revisa si escaneo está dentro de cooldown
      const time_stamp_unix = moment.unix(scanTimestamp / 1000);
      const time_stamp_dia = time_stamp_unix.format('DD.MM.YYYY');
      const myCapacho_dia = textoNFC + '-' + time_stamp_dia;

      const fetchLocal = () => {
        const localLibraryRaw = storage.getString('localCooldown');
        const localLibrary = JSON.parse(localLibraryRaw);
        // Ver si hay cooldown guardado
        if (textoNFC in localLibrary) {
          // Si hay, comparar con timestamp
          const intervalo =
            (Number(scanTimestamp) - localLibrary[textoNFC]) / 1000;
          if (intervalo < storage.getNumber('cooldown')) {
            // Si es menor, reportar cooldown local y enviar a Scan
            return true;
          } else {
            // Si no, reemplazar timestamp de cooldown para este capacho
            localLibrary[textoNFC] = Number(scanTimestamp);
            storage.set('localCooldown', JSON.stringify(localLibrary));
          }
        } else {
          localLibrary[textoNFC] = Number(scanTimestamp);
          storage.set('localCooldown', JSON.stringify(localLibrary));
        }
        return false;
      };

      const fetchData = async () => {
        let isCooldown = false;
        //Llama a localCooldown primero
        const localResponse = fetchLocal();
        if (localResponse) {
          setIsError(true);
          isCooldown = true;
          setStatus(2);
          setLabelText('¡POCO TIEMPO ENTRE ESCANEOS!');
        } else {
          const response = await getLastScan(myCapacho_dia);
          if (!response) {
            // Agrega escaneo a Paquetes
            paquetes.push(newPaquete);
            storage.set('paquetes', JSON.stringify(paquetes));
          } else {
            // Avisar que está en cooldown
            setIsError(true);
            isCooldown = true;
            setStatus(2);
            setLabelText('¡POCO TIEMPO ENTRE ESCANEOS!');
          }
        }
        // Procesar paquetes
        processPaquetes(paquetes, myCapacho_dia, isCooldown);
        return true;
      };

      // call the function
      fetchData()
        // make sure to catch any error
        .catch(console.error);
    } else {
      // TextoNFC es null, sólo procesa la cola de paquetes
      console.log('10 MINUTOS: PASA A CHECK');
      // Obtener arreglo de paquetes
      let rawPaquetes = storage.getString('paquetes');
      if (rawPaquetes === undefined) {
        rawPaquetes = JSON.stringify([]);
      }
      const paquetes = JSON.parse(rawPaquetes);
      processPaquetes(paquetes, null, false);
    }
  }, []);

  async function sendToPodio(
    id_cosecha,
    nombre_capturador,
    time_stamp_raw,
    temp_localiz,
    id_capturador,
  ) {
    try {
      // Dándole formato a los campos a enviar
      const time_stamp_unix = moment.unix(time_stamp_raw / 1000);
      const time_stamp_dia = time_stamp_unix.format('DD.MM.YYYY');
      const time_stamp = time_stamp_unix.format('YYYY-MM-DD HH:mm:ss');
      const time_stamp_envio = moment().format('YYYY-MM-DD HH:mm:ss');
      const capacho_dia = id_cosecha + '-' + time_stamp_dia;
      // setCapachoDia(capacho_dia);
      const baseUrl = storage.getString('workUrl');
      //const queryParams = `?id_cosecha=${id_cosecha}&nombre_capturador=${nombre_capturador}&time_stamp=${time_stamp}&time_stamp_envio=${time_stamp_envio}&temp_localiz=${temp_localiz}&id_capturador=${id_capturador}`;
      const queryParams = `?id_cosecha=${id_cosecha}&nombre_capturador=${nombre_capturador}&time_stamp=${time_stamp}&time_stamp_envio=${time_stamp_envio}&temp_localiz=${temp_localiz}&id_capturador=${id_capturador}&capacho_dia=${capacho_dia}`;
      const url = baseUrl + queryParams;

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        console.log('Datos enviados a Podio exitosamente: ' + url);
        return true;
      } else {
        console.error('Error al enviar datos a Podio.');
        return false;
      }
    } catch (error) {
      console.error('(Check:123) Error en la solicitud a Podio:', error);
      return false;
    }
  }

  async function processPaquetes(paquetes, capacho_dia, isCooldown) {
    if (paquetes.length === 0) {
      console.log('Todos los paquetes han sido procesados.');
      // Navegar a Scan
      let sendStatus = 0;
      if (isCooldown) {
        sendStatus = 2;
      }
      setTimeout(() => {
        navigation.navigate('Scan', {
          latitude,
          longitude,
          username,
          capacho_dia,
          isError,
          status: sendStatus,
        });
      }, storage.getNumber('delay') * 1000);
      return;
    }

    const primerPaquete = paquetes[0];

    const exito = await sendToPodio(
      primerPaquete.id_cosecha,
      primerPaquete.nombre_capturador,
      primerPaquete.time_stamp,
      primerPaquete.temp_localiz,
      primerPaquete.id_capturador,
    );

    if (exito) {
      // Si la solicitud fue exitosa, elimina el primer elemento del arreglo
      paquetes.shift();
      storage.set('paquetes', JSON.stringify(paquetes));
    } else {
      // No se pudo enviar paquetes a Podio.
      // Avisar en pantalla que hay error de conexión
      setIsError(true);
      if (!isCooldown) {
        setStatus(1);
        setLabelText('REGISTRADO, SE ENVIARÁ AL TENER SEÑAL');
      }
      // Volver a Scan
      setTimeout(() => {
        navigation.navigate('Scan', {
          latitude,
          longitude,
          username,
          capacho_dia,
          isError,
          status: 1,
        });
      }, storage.getNumber('delay') * 1000);
      return;
    }

    // Llama recursivamente para procesar el próximo paquete
    processPaquetes(paquetes, capacho_dia, isCooldown);
  }

  async function getLastScan(myCapacho_dia) {
    console.log('Capacho_dia generado por app: ', myCapacho_dia);
    if (myCapacho_dia !== null) {
      try {
        const baseUrl =
          'https://procfu.com/widgets/code/5e725ra6552253087b905zx6';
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
          // Ver si es una fecha o un null
          const data = await response.text();
          console.log('Data traída desde Podio: ', data);
          if (data.startsWith('Diario')) {
            // Es un null
            return false;
          } else {
            // Convertir fecha a formato unix
            try {
              const fechaMoment = moment(data, 'YYYY-MM-DD HH:mm:ss');
              const timestamp = fechaMoment.valueOf();
              // Comparar intervalo con cooldown
              const tiempoActual = moment().valueOf();
              const diferenciaEnSegundos = (tiempoActual - timestamp) / 1000;
              // Setear
              if (storage.contains('cooldown')) {
                if (diferenciaEnSegundos < storage.getNumber('cooldown')) {
                  return true;
                } else {
                  return false;
                }
              } else {
                return false;
              }
            } catch (error) {
              console.error(
                'Error al convertir dato retornado a fecha:',
                error,
              );
              return false;
            }
          }

          return true;
        } else {
          console.error('Error al recibir datos desde Podio.');
          return false;
        }
      } catch (error) {
        console.error('(Check:221) Error en la solicitud a Podio:', error);
        return false;
      }
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.smallButton} // Nuevo estilo para el botón pequeño
        onPress={handleGoBack}>
        <Text style={styles.smallButtonText}>Volver a Home</Text>
      </TouchableOpacity>
      <Text style={styles.label}>Texto NFC: {textoNFC}</Text>
      <Text style={styles.label}>
        Día: {moment.unix(scanTimestamp / 1000).format('DD-MM-YYYY')}
      </Text>
      <Text style={styles.label}>
        Hora: {moment.unix(scanTimestamp / 1000).format('HH:mm:ss')}
      </Text>
      <Text style={styles.label}>Latitud: {Number(latitude).toFixed(3)}</Text>
      <Text style={styles.label}>Longitud: {Number(longitude).toFixed(3)}</Text>
      <Text style={styles.label}>Nombre: {username}</Text>
      {status === 0 && <Text style={styles.bigLabelSuccess}>{labelText}</Text>}
      {status === 1 && <Text style={styles.bigLabelWarn}>{labelText}</Text>}
      {status === 2 && <Text style={styles.cooldownLabel}>{labelText}</Text>}
    </View>
  );
};

export default Check;
