import React, { useState } from 'react';
import { TextInput, StyleSheet, View } from 'react-native';
import { styles } from './styles';

export function TextArea() {
  const [text, onChangeText] = useState('');

  return (
    <TextInput
    style={styles.input}
    onChangeText={onChangeText}
    value={text}
    placeholder="Your text here..."
    
    multiline={true} 
    numberOfLines={5} 
    textAlignVertical="top" 
    />
  );
}
