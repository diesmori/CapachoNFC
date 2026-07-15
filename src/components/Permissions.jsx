import {Platform} from 'react-native';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';

// Función para solicitar permisos de ubicación
async function requestLocationPermission() {
  if (Platform.OS === 'android') {
    const permissionStatus = await check(
      PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    );

    if (permissionStatus === RESULTS.GRANTED) {
      console.log('Permiso de ubicación ya concedido.');
      return true;
    }

    const requestStatus = await request(
      PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    );

    if (requestStatus === RESULTS.GRANTED) {
      console.log('Permiso de ubicación concedido con éxito.');
      return true;
    } else {
      console.log('Permiso de ubicación denegado.');
      return false;
    }
  } else if (Platform.OS === 'ios') {
    const permissionStatus = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

    if (permissionStatus === RESULTS.GRANTED) {
      console.log('Permiso de ubicación ya concedido.');
      return true;
    }

    const requestStatus = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

    if (requestStatus === RESULTS.GRANTED) {
      console.log('Permiso de ubicación concedido con éxito.');
      return true;
    } else {
      console.log('Permiso de ubicación denegado.');
      return false;
    }
  } else {
    console.log(
      'La plataforma no es compatible para solicitar permisos de ubicación.',
    );
    return false;
  }
}

export default requestLocationPermission;
