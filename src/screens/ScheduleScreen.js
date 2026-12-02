import React, { useState } from "react";

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
  Pressable,
} from "react-native";

import { Button, Field } from "../components";
import {
  SERVICE_TYPES,
  isValidIsoDate,
  toDisplayDate,
  toIsoDate,
} from "../utils";
import { styles } from "../styles";

export function ScheduleScreen({ initial, onSave, onCancel }) {
  const preset = !initial || SERVICE_TYPES.includes(initial.serviceType);

  const [serviceType, setServiceType] = useState(
    preset ? (initial?.serviceType ?? "Oil change") : "Other",
  );

  const [custom, setCustom] = useState(preset ? "" : initial.serviceType);

  const [mileage, setMileage] = useState(String(initial?.nextDueMileage ?? ""));

  const [date, setDate] = useState(toDisplayDate(initial?.nextDueDate));
  const [notes, setNotes] = useState(initial?.notes ?? "");

  function save() {
    const service = serviceType === "Other" ? custom.trim() : serviceType;

    const miles = mileage.trim();
    const dueDate = toIsoDate(date);
    if (!service) {
      return Alert.alert("Missing service type", "Enter a service type.");
    }

    if (!miles && !dueDate) {
      return Alert.alert("Missing due target", "Enter a due mileage or date.");
    }

    if (
      miles &&
      (!/^\d+$/.test(miles) ||
        !Number.isSafeInteger(Number(miles)) ||
        Number(miles) <= 0)
    ) {
      return Alert.alert("Invalid mileage", "Enter a positive whole number.");
    }

    if (dueDate && !isValidIsoDate(dueDate)) {
      return Alert.alert("Invalid date", "Use YYYY-MM-DD.");
    }

    if (date.trim() && !isValidIsoDate(dueDate)) {
      return Alert.alert("Invalid date", "Use MM/DD/YYYY.");
    }

    onSave({
      serviceType: service,
      nextDueMileage: miles ? Number(miles) : null,
      nextDueDate: dueDate,
      notes: notes.trim(),
    });
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.screenContent}
      >
        <Text style={styles.pageTitle}>
          {initial ? "Edit Reminder" : "Schedule Maintenance"}
        </Text>

        <Text style={styles.pageSubtitle}>
          Plan your next service by date, mileage, or both.
        </Text>

        <Text style={styles.fieldLabel}>Service Type</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {SERVICE_TYPES.map((type) => (
            <Pressable
              key={type}
              onPress={() => setServiceType(type)}
              style={[styles.chip, serviceType === type && styles.chipSelected]}
            >
              <Text
                style={[
                  styles.chipText,
                  serviceType === type && styles.chipTextSelected,
                ]}
              >
                {type}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {serviceType === "Other" && (
          <Field
            label="Custom Service"
            value={custom}
            onChangeText={setCustom}
          />
        )}

        <Field
          label="Due Mileage (mi)"
          value={mileage}
          onChangeText={setMileage}
          keyboardType="number-pad"
          placeholder="5000"
        />

        <Field
          label="Due Date (MM/DD/YYYY)"
          value={date}
          onChangeText={setDate}
          placeholder="MM/DD/YYYY"
        />

        <Field
          label="Notes (Optional)"
          value={notes}
          onChangeText={setNotes}
          multiline
        />

        <View style={styles.formActions}>
          <View style={styles.flexButton}>
            <Button title="Cancel" kind="secondary" onPress={onCancel} />
          </View>

          <View style={styles.flexButton}>
            <Button title="Save Reminder" onPress={save} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
