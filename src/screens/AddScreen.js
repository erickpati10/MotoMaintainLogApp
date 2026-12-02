import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';
import { MaintenanceForm } from '../components';
import { styles } from '../styles';
export function AddScreen({ onSubmit, onCancel, }) {
    return (<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={styles.screenContent}>
        <Text style={styles.pageTitle}>Add maintenance</Text>
        <Text style={styles.pageSubtitle}>
          Record completed work and optionally schedule the next service.
        </Text>
        <MaintenanceForm onSubmit={onSubmit} onCancel={onCancel} submitLabel="Save maintenance"/>
      </ScrollView>
    </KeyboardAvoidingView>);
}
