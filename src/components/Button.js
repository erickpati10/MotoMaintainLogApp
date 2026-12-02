import React from 'react';
import { Pressable, Text } from 'react-native';
import { styles } from '../styles';
export function Button({ title, onPress, kind = 'primary', disabled = false, }) {
    return (<Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={({ pressed }) => [
            styles.button,
            kind === 'primary' && styles.primaryButton,
            kind === 'secondary' && styles.secondaryButton,
            kind === 'danger' && styles.dangerButton,
            kind === 'ghost' && styles.ghostButton,
            disabled && styles.disabledButton,
            pressed && !disabled && styles.pressed,
        ]}>
      <Text style={[
            styles.buttonText,
            kind === 'primary' && styles.primaryButtonText,
            kind === 'secondary' && styles.secondaryButtonText,
            kind === 'danger' && styles.dangerButtonText,
            kind === 'ghost' && styles.ghostButtonText,
        ]}>
        {title}
      </Text>
    </Pressable>);
}
