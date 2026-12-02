import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles';
export function EmptyState({ title, body }) {
    return (<View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
    </View>);
}
