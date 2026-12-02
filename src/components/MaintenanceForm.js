import React, { useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import {
  isValidIsoDate,
  parseNumber,
  SERVICE_TYPES,
  todayIso,
  toDisplayDate,
  toIsoDate,
} from "../utils";
import { styles } from "../styles";
import { Button } from "./Button";
import { Field } from "./Field";
export function MaintenanceForm({ initial, onSubmit, onCancel, submitLabel }) {
  const initialServiceIsPreset = initial
    ? SERVICE_TYPES.includes(initial.serviceType)
    : true;
  const [serviceType, setServiceType] = useState(
    initialServiceIsPreset ? (initial?.serviceType ?? "Oil change") : "Other",
  );
  const [customServiceType, setCustomServiceType] = useState(
    initialServiceIsPreset ? "" : (initial?.serviceType ?? ""),
  );
  const [date, setDate] = useState(toDisplayDate(initial?.date ?? todayIso()));
  const [mileage, setMileage] = useState(
    initial ? String(initial.mileage) : "",
  );
  const [cost, setCost] = useState(initial ? String(initial.cost) : "");
  const [shop, setShop] = useState(initial?.shop ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [nextDueMileage, setNextDueMileage] = useState(
    initial?.nextDueMileage === null || initial?.nextDueMileage === undefined
      ? ""
      : String(initial.nextDueMileage),
  );
  const [nextDueDate, setNextDueDate] = useState(
    toDisplayDate(initial?.nextDueDate),
  );
  const handleSubmit = () => {
    const mileageNumber = parseNumber(mileage);
    const costNumber = parseNumber(cost);
    const dueMileageNumber = nextDueMileage.trim()
      ? parseNumber(nextDueMileage)
      : null;
    const finalServiceType =
      serviceType === "Other" ? customServiceType.trim() : serviceType.trim();
    if (!finalServiceType) {
      Alert.alert("Missing service type", "Choose or enter a service type.");
      return;
    }
    if (!isValidIsoDate(toIsoDate(date))) {
      Alert.alert("Invalid date", "Use the format MM/DD/YYYY.");
      return;
    }
    if (!mileage.trim()) {
      Alert.alert(
        "Missing mileage",
        "Enter the motorcycle mileage at service.",
      );
      return;
    }
    if (dueMileageNumber !== null && dueMileageNumber <= mileageNumber) {
      Alert.alert(
        "Check next mileage",
        "The next due mileage should be greater than the service mileage.",
      );
      return;
    }
    if (nextDueDate.trim() && !isValidIsoDate(toIsoDate(nextDueDate))) {
      Alert.alert("Invalid next date", "Use the format MM/DD/YYYY.");
      return;
    }
    onSubmit({
      serviceType: finalServiceType,
      date: toIsoDate(date),
      mileage: mileageNumber,
      cost: costNumber,
      shop: shop.trim(),
      notes: notes.trim(),
      nextDueMileage: dueMileageNumber,
      nextDueDate: toIsoDate(nextDueDate),
    });
  };
  return (
    <View>
      <Text style={styles.fieldLabel}>Service type</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {SERVICE_TYPES.map((type) => {
          const selected = serviceType === type;
          return (
            <Pressable
              key={type}
              onPress={() => setServiceType(type)}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text
                style={[styles.chipText, selected && styles.chipTextSelected]}
              >
                {type}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {serviceType === "Other" ? (
        <Field
          label="Custom service type"
          value={customServiceType}
          onChangeText={setCustomServiceType}
          placeholder="Valve adjustment"
        />
      ) : null}

      <Field
        label="Service date"
        value={date}
        onChangeText={setDate}
        placeholder="MM/DD/YYYY"
        helper="MM/DD/YYYY"
      />

      <Field
        label="Mileage at service (mi)"
        value={mileage}
        onChangeText={setMileage}
        placeholder="12500"
        keyboardType="number-pad"
      />

      <Field
        label="Cost (USD)"
        value={cost}
        onChangeText={setCost}
        placeholder="89.99"
        keyboardType="decimal-pad"
      />
      <Field
        label="Shop or mechanic"
        value={shop}
        onChangeText={setShop}
        placeholder="Optional"
      />
      <Field
        label="Notes"
        value={notes}
        onChangeText={setNotes}
        placeholder="Parts used, work completed, issues found..."
        multiline
      />

      <View style={styles.divider} />
      <Text style={styles.subheading}>Next service reminder</Text>
      <Text style={styles.helperBlock}>
        Use the interval listed in your motorcycle owner or service manual.
      </Text>
      <Field
        label="Next due mileage"
        value={nextDueMileage}
        onChangeText={setNextDueMileage}
        placeholder="Optional"
        keyboardType="number-pad"
      />
      <Field
        label="Next Due Date (MM/DD/YYYY)"
        value={nextDueDate}
        onChangeText={setNextDueDate}
        placeholder="Optional: MM/DD/YYYY"
      />

      <View style={styles.formActions}>
        {onCancel ? (
          <View style={styles.flexButton}>
            <Button title="Cancel" onPress={onCancel} kind="secondary" />
          </View>
        ) : null}
        <View style={styles.flexButton}>
          <Button title={submitLabel} onPress={handleSubmit} />
        </View>
      </View>
    </View>
  );
}
