import React from 'react';
import { View, TextInput } from 'react-native';

import { styles } from './styles';

export function Input() {
  return (
    <View style={styles.container}>
        <TextInput placeholder="Text"/>
    </View>
  );
}