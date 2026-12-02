import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { colors } from '../theme';
import { styles } from '../styles';
export function Field({ label, value, onChangeText, placeholder, keyboardType = 'default', multiline = false, helper, }) {
    return (<View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput accessibilityLabel={label} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.textMuted} keyboardType={keyboardType} multiline={multiline} style={[styles.input, multiline && styles.multilineInput]}/>
      {helper ? <Text style={styles.helper}>{helper}</Text> : null}
    </View>);
}
