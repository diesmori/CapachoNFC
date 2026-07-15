import {React, Component} from 'react';
import {Button, View, Text} from 'react-native';
import NfcManager, {NdefParser, NfcTech} from 'react-native-nfc-manager';
import GeolocationService from 'react-native-geolocation-service';
import moment from 'moment';

export default class NFCReader extends Component {
  state = {
    textoNFC: '',
    buttonDisabled: false,
    buttonText: 'ESCANEAR CAPACHO',
    scanTimestamp: '',
  };
  handleClick = NFCdata => {
    // Los datos deben enviarse como FormData
    let fd = new FormData();
    fd.append('app_id', 28923550);
    fd.append('silent', true);
    fd.append('hook', true);
    fd.append(
      'fields',
      JSON.stringify({
        idcapacho: NFCdata,
        title: 'Prueba desde app',
        fechatexto: moment(Date.now()).format('LLL'),
        locationtexto: '-33.639,-70.52358',
      }),
    );

    fetch('https://procfu.com/exe/podio_item_create.pf', {
      method: 'POST',
      headers: {
        Authorization: 'Basic NDA1NTg1NTprSkFEeDNickxWNzk=',
      },
      body: fd,
    }).then(async response => {
      const backendHtmlString = await response.text();
      console.log(backendHtmlString);
    });
  };  

  parseText = tag => {
    if (tag.ndefMessage) {
      const text = tag.ndefMessage[0].payload.reduce(
        (acc, byte) => acc + String.fromCharCode(byte),
        '',
      );
      return text.slice(3);
    }
    return null;
  };

  async readNdef() {
    this.setState({buttonText: 'ESCANEANDO...', buttonDisabled: true});
    let response;
    try {
      // register for the NFC tag with NDEF in it
      await NfcManager.requestTechnology(NfcTech.Ndef);
      // the resolved tag object will contain `ndefMessage` property
      const rawTag = await NfcManager.getTag();
      const tag = this.parseText(rawTag);
      // console.error('Tag found', tag);
      response = tag;
    } catch (ex) {
      console.error('Oops!', ex);
    } finally {
      // stop the nfc scanning
      // Hacer POST a ProcFu
      this.handleClick(response);
      NfcManager.cancelTechnologyRequest();
      this.setState({
        textoNFC: response,
        buttonText: 'ESCANEAR CAPACHO',
        buttonDisabled: false,
        scanTimestamp: Date.now(),
      });
    }
  }

  render() {
    NfcManager.start();
    return (
      <View>
        <Button
          title={this.state.buttonText}
          disabled={this.state.buttonDisabled}
          onPress={() => {
            this.readNdef(); //usual call like vanilla javascript, but uses this operator
          }}
        />
        <Text>{this.state.textoNFC}</Text>
        <Text>{moment(this.state.scanTimestamp).format('LLL')}</Text>
        <Button
          title="BORRAR"
          onPress={() => {
            this.setState({
              textoNFC: '',
              scanTimestamp: '',
            });
          }}
        />
      </View>
    );
  }
}
