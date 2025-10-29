import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View,Text, Image } from 'react-native';
import { Button } from './src/components/Button';

import favicon from './assets/favicon.png';
import { useState } from 'react';
import { Input } from './src/components/Input';
import { TextArea } from './src/components/TextArea';

export default function App() {

  const [open, setOpen] = useState(false);

  return (
    <View style={ open ? styles.container2 : styles.container }>
      {!open && <Image source={favicon} style={{width: 64, height: 64, marginBottom: 20}} />}
      
      {!open && <Button onPress={()=>{setOpen(true)}} text="activate bat signal"/>}

      {open && ( 
        <>
          <Image source={favicon} style={{width: 50, height: 50, marginBottom: 20}} />
          <Input />
          <Text style={styles.label}>Label</Text>
          <Input />
          <Text style={styles.text}>This is your hint</Text>
          <TextArea/>
          <Text style={styles.label}>Label</Text>
          <TextArea/>
          <Text style={styles.text}>This is your hint</Text>
          <Button onPress={()=>{setOpen(false)}} text="Enviar"/>
        </>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    padding: 30,
  },
  container2: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    padding: 30,
  },
  label: {
    paddingTop: 10,
    paddingBottom: 5,
    fontSize: 20,
  },
  text: {
    paddingVertical: 10,
    fontSize: 15,
  },
});
