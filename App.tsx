import 'react-native-gesture-handler';
import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Login from './src/components/Login';
import Home from './src/components/Home';
import Scan from './src/components/Scan';
import Check from './src/components/Check';
import requestLocationPermission from './src/components/Permissions';

import {MMKV} from 'react-native-mmkv';

const Stack = createNativeStackNavigator();
export const storage = new MMKV();
//Setear por única vez un ID para cada dispositivo
const hasDeviceUid = storage.contains('id_capturador');
if (!hasDeviceUid) {
  storage.set('id_capturador', Math.floor(Math.random() * 1000000000));
}
//Setear por única vez un cooldown local.
const hasLocalCooldown = storage.contains('localCooldown');
if (!hasLocalCooldown) {
  const localSeed = {EM1078: 1700411538000};
  storage.set('localCooldown', JSON.stringify(localSeed));
}
// Resetear paquetes
//storage.set('paquetes', JSON.stringify([]));
requestLocationPermission();

export default function App() {
  // Mostrar o no el nombre de la vista en la parte superior
  const headerShown = false;
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={Login}
          options={{headerShown: headerShown}}
        />
        <Stack.Screen
          name="Home"
          component={Home}
          options={{headerShown: headerShown}}
        />
        <Stack.Screen
          name="Check"
          component={Check}
          options={{headerShown: headerShown}}
        />
        <Stack.Screen
          name="Scan"
          component={Scan}
          options={{headerShown: headerShown}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
