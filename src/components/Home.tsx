import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import moment from 'moment';
import Geolocation from 'react-native-geolocation-service';
import {storage} from '../../App';
import {styles} from './styles/black';

const Home = ({route, navigation}) => {
  const username = route.params.username;
  const [dateTime, setDateTime] = useState(moment().format('HH:mm:ss'));
  const [latitude, setLatitude] = useState(0);
  const [longitude, setLongitude] = useState(0);
  const [packageCount, setPackageCount] = useState(0);
  const [isScanButtonDisabled, setIsScanButtonDisabled] = useState(
    latitude === 0 && longitude === 0,
  );

  // Función para actualizar la hora cada segundo
  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(moment().format('HH:mm:ss'));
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

  // Actualiza la ubicación
  useEffect(() => {
    const interval = setInterval(() => {
      updateLocation();
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleScanButtonPress = () => {
    // Navega a "Scan" y pasa los datos de Latitud y Longitud
    navigation.navigate('Scan', {
      latitude: latitude,
      longitude: longitude,
      username: username,
      capacho_dia: null,
      isError: false,
      status: null,
    });
  };

  const getPackagesNumber = () => {
    const rawPaquetes = storage.getString('paquetes');
    if (rawPaquetes === undefined) {
      return 0;
    }
    const paquetes = JSON.parse(rawPaquetes);
    const paquetesCount = paquetes.length;
    return paquetesCount;
  };

  useEffect(() => {
    // Verifica si Latitud y Longitud son iguales a 0 y actualiza el estado del botón
    setIsScanButtonDisabled(latitude === 0 && longitude === 0);
  }, [latitude, longitude]);

  return (
    <View style={styles.container}>
      <View>
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.smallButtonText}>Volver a Login</Text>
        </TouchableOpacity>
      </View>
      <View>
        <Text style={styles.label}>Día: {moment().format('YYYY-MM-DD')}</Text>
        <Text style={styles.label}>Hora: {dateTime}</Text>
        <Text style={styles.label}>Latitud: {Number(latitude).toFixed(3)}</Text>
        <Text style={styles.label}>
          Longitud: {Number(longitude).toFixed(3)}
        </Text>
        <Text style={styles.label}>
          Escaneos sin enviar: {getPackagesNumber()}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.startButton}
        onPress={handleScanButtonPress}
        disabled={isScanButtonDisabled}>
        <Text style={styles.startButtonText}>Escanear</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;
