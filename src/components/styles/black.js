import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingVertical: '10%',
    backgroundColor: 'black',
  },
  containerScan: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingBottom: 0,
    borderWidth: 15, // Añade el ancho del borde según sea necesario
    borderColor: 'blue', // Color del borde
    backgroundColor: 'black',
  },
  manualContainer: {
    flexDirection: 'row',
    alignItems: 'center', // Alinea los elementos verticalmente en el centro (opcional)
    justifyContent: 'space-between', // Distribuye el espacio entre los elementos
    paddingHorizontal: '20%', // Espaciado horizontal opcional
  },
  logo: {
    width: 200, // Ajusta el ancho según sea necesario
    height: 200, // Ajusta la altura según sea necesario
    marginBottom: '5%', // Espaciado entre el logo y el campo de usuario
  },
  label: {
    marginVertical: '3%',
    fontSize: 24, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
  },
  countLabel: {
    marginTop: '5%',
    width: '80%',
    fontSize: 64, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  bigLabel: {
    paddingTop: '15%',
    marginVertical: '15%',
    fontSize: 44, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  bigLabel2: {
    paddingTop: '15%',
    marginVertical: 0,
    fontSize: 44, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  bigLabelSuccess: {
    paddingTop: '10%',
    marginVertical: 0,
    fontSize: 44, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    backgroundColor: 'green',
  },
  bigLabelWarn: {
    paddingVertical: '10%',
    marginVertical: 0,
    fontSize: 44, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    backgroundColor: 'yellow',
  },
  cooldownLabel: {
    paddingVertical: '10%',
    marginVertical: 0,
    fontSize: 44, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    backgroundColor: 'red',
  },
  smallLabelSuccess: {
    paddingVertical: 0,
    width: '100%',
    fontSize: 24, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    backgroundColor: 'green',
  },
  smallLabelWarn: {
    paddingVertical: 0,
    width: '100%',
    fontSize: 24, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    backgroundColor: 'yellow',
  },
  smallLabelError: {
    paddingVertical: 0,
    width: '100%',
    fontSize: 24, // Ajusta el tamaño de fuente según sea necesario
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    backgroundColor: 'red',
  },
  input: {
    height: '10%',
    borderColor: 'white',
    color: 'white',
    borderWidth: 1,
    marginBottom: '3%',
    paddingHorizontal: '3%',
    width: '80%',
    fontSize: 20,
  },
  startButton: {
    backgroundColor: '#D40016', // Cambia el color del botón según sea necesario
    paddingVertical: '3%',
    paddingHorizontal: '5%',
    borderRadius: 5,
    marginTop: '5%',
    width: '80%',
  },
  startButtonText: {
    fontSize: 30,
    color: 'white', // Cambia el color del texto del botón según sea necesario
    textAlign: 'center',
  },
  smallButton: {
    backgroundColor: '#CCCCCC', // Cambia el color del botón según sea necesario
    paddingVertical: '3%',
    paddingHorizontal: '10%',
    borderRadius: 5,
    marginTop: '5%',
    marginBottom: '3%',
    width: '80%',
  },
  smallButtonText: {
    fontSize: 18,
    color: '#D40016', // Cambia el color del texto del botón según sea necesario
    textAlign: 'center',
  },
  version: {
    fontSize: 8,
    color: 'white', // Cambia el color del texto del botón según sea necesario
    textAlign: 'center',
    position: 'absolute',
    bottom: 20,
    left: 0,
  },
});
