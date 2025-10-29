import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

import { styles } from './styles';

interface ButtonProps {
  text: string;
  onPress?: () => void;
}

export function Button({text, ...rest}: ButtonProps) {  
  return (
    <TouchableOpacity style={styles.container} {...rest}>  
        <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
}