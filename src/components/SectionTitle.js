import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles';
export function SectionTitle({ title, action, }) {
    return (<View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action}
    </View>);
}
