import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 50,
  },
  containerScan: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 100,
    borderWidth: 15, // Añade el ancho del borde según sea necesario
    borderColor: 'blue', // Color del borde
  },
  logo: {
    width: 200, // Ajusta el ancho según sea necesario
    height: 200, // Ajusta la altura según sea necesario
    marginBottom: 20, // Espaciado entre el logo y el campo de usuario
  },
  label: {
    marginVertical: 10,
    fontSize: 24, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'black',
  },
  countLabel: {
    marginTop: 10,
    width: '80%',
    fontSize: 64, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },
  bigLabel: {
    paddingTop: 80,
    marginVertical: 30,
    fontSize: 44, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },
  bigLabel2: {
    paddingTop: 50,
    marginVertical: 0,
    fontSize: 44, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },
  cooldownLabel: {
    paddingVertical: 30,
    marginVertical: 0,
    fontSize: 44, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    backgroundColor: 'red',
  },
  input: {
    height: 60,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: '80%',
    fontSize: 20,
  },
  startButton: {
    backgroundColor: '#D40016', // Cambia el color del botón según sea necesario
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 10,
    width: '80%',
  },
  startButtonText: {
    fontSize: 30,
    color: 'white', // Cambia el color del texto del botón según sea necesario
    textAlign: 'center',
  },
  smallButton: {
    backgroundColor: '#CCCCCC', // Cambia el color del botón según sea necesario
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 10,
    marginBottom: 50,
    width: '80%',
  },
  smallButtonText: {
    fontSize: 18,
    color: '#D40016', // Cambia el color del texto del botón según sea necesario
    textAlign: 'center',
  },
});
