import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import {
  isValidIsoDate,
  parseNumber,
  toDisplayDate,
  toIsoDate,
} from "../utils";
import { deleteMotorcyclePhoto, saveMotorcyclePhoto } from "../photoStorage";
import { Button, Field } from "../components";
import { styles } from "../styles";
import { getMotorcycleModels } from "../services/motorcycleApi";
import { findOwnersManual } from "../services/manualService";
export function ProfileScreen({ profile, onSave, onReset }) {
  const [nickname, setNickname] = useState(profile.nickname);
  const [year, setYear] = useState(profile.year);
  const [make, setMake] = useState(profile.make);
  const [model, setModel] = useState(profile.model);
  const [currentMileage, setCurrentMileage] = useState(
    String(profile.currentMileage || ""),
  );
  const [licensePlate, setLicensePlate] = useState(profile.licensePlate);
  const [purchaseDate, setPurchaseDate] = useState(
    toDisplayDate(profile.purchaseDate),
  );
  const [photoUri, setPhotoUri] = useState(profile.photoUri);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [models, setModels] = useState([]);
  const [loadingModels, setLoadingModels] = useState(false);

  const searchModels = async () => {
    if (!make.trim() || !/^\d{4}$/.test(year.trim())) {
      Alert.alert(
        "Missing information",
        "Enter a motorcycle make and a valid year.",
      );
      return;
    }

    setLoadingModels(true);
    setModels([]);

    try {
      const results = await getMotorcycleModels(make.trim(), year.trim());

      setModels(results);

      if (results.length === 0) {
        Alert.alert("No models found", "You can enter your model manually.");
      }
    } catch (error) {
      Alert.alert("Search failed", error.message);
    } finally {
      setLoadingModels(false);
    }
  };
  useEffect(() => {
    setNickname(profile.nickname);
    setYear(profile.year);
    setMake(profile.make);
    setModel(profile.model);
    setCurrentMileage(String(profile.currentMileage || ""));
    setLicensePlate(profile.licensePlate);
    setPurchaseDate(toDisplayDate(profile.purchaseDate));
    setPhotoUri(profile.photoUri);
  }, [profile]);
  const savePickedPhoto = async (asset) => {
    setPhotoBusy(true);
    try {
      const storedUri = await saveMotorcyclePhoto(asset.uri, asset.fileName);
      setPhotoUri(storedUri);
    } catch {
      Alert.alert(
        "Photo could not be saved",
        "Please choose a different photo.",
      );
    } finally {
      setPhotoBusy(false);
    }
  };
  const choosePhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Photos permission required",
        "Allow MotoMaintain to access your photos so you can add your motorcycle picture.",
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset) {
      await savePickedPhoto(asset);
    }
  };
  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Camera permission required",
        "Allow MotoMaintain to use your camera so you can photograph your motorcycle.",
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset) {
      await savePickedPhoto(asset);
    }
  };
  const handleSave = () => {
    if (purchaseDate.trim() && !isValidIsoDate(toIsoDate(purchaseDate))) {
      Alert.alert("Invalid purchase date", "Use the format MM/DD/YYYY.");
      return;
    }
    const previousPhotoUri = profile.photoUri;
    onSave({
      nickname: nickname.trim() || "My Motorcycle",
      year: year.trim(),
      make: make.trim(),
      model: model.trim(),
      currentMileage: parseNumber(currentMileage),
      licensePlate: licensePlate.trim().toUpperCase(),
      purchaseDate: toIsoDate(purchaseDate),
      photoUri,
    });
    if (previousPhotoUri && previousPhotoUri !== photoUri) {
      void deleteMotorcyclePhoto(previousPhotoUri);
    }
  };
  const previewSource = photoUri
    ? { uri: photoUri }
    : require("../../assets/ktm-duke-390.png");
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.flex}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.screenContent}
      >
        <Text style={styles.pageTitle}>Settings</Text>
        <Text style={styles.pageSubtitle}>
          Update your motorcycle profile, photo, and current mileage.
        </Text>

        <View style={styles.profilePreview}>
          <Image
            source={previewSource}
            resizeMode={photoUri ? "cover" : "contain"}
            style={styles.profilePreviewImage}
          />
          {!photoUri ? (
            <View style={styles.photoHintOverlay}>
              <Text style={styles.photoHintText}>
                Add your motorcycle photo
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.photoActions}>
          <View style={styles.photoActionCell}>
            <Button
              title={photoBusy ? "Saving…" : "Choose photo"}
              onPress={() => void choosePhoto()}
              kind="secondary"
              disabled={photoBusy}
            />
          </View>
          <View style={styles.photoActionCell}>
            <Button
              title="Take photo"
              onPress={() => void takePhoto()}
              kind="secondary"
              disabled={photoBusy}
            />
          </View>
        </View>
        {photoUri ? (
          <Button
            title="Remove photo"
            onPress={() => setPhotoUri("")}
            kind="ghost"
            disabled={photoBusy}
          />
        ) : null}
        <Text style={styles.photoHelper}>
          The photo is stored on this device and shown on your dashboard.
        </Text>

        <Field
          label="Nickname"
          value={nickname}
          onChangeText={setNickname}
          placeholder="My Motorcycle"
        />
        <Field
          label="Year"
          value={year}
          onChangeText={(value) => {
            setYear(value);
            setModels([]);
          }}
          placeholder="2025"
          keyboardType="number-pad"
        />

        <Field
          label="Make"
          value={make}
          onChangeText={(value) => {
            setMake(value);
            setModels([]);
          }}
          placeholder="Yamaha"
        />

        <Button
          title={loadingModels ? "Searching..." : "Find Models"}
          onPress={searchModels}
          disabled={loadingModels}
        />

        {models.length > 0 && (
          <View style={{ maxHeight: 250, marginVertical: 12 }}>
            <ScrollView nestedScrollEnabled>
              {models.map((item) => (
                <View key={item.id} style={{ marginBottom: 8 }}>
                  <Button
                    title={item.model}
                    kind="secondary"
                    onPress={() => {
                      setModel(item.model);
                      setModels([]);
                    }}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        <Field
          label="Model"
          value={model}
          onChangeText={setModel}
          placeholder="YZF-R7"
        />

        <View style={{ marginTop: 20, marginBottom: 20 }}>
          <Text style={styles.pageTitle}>Owner's Manual</Text>

          <Text style={styles.pageSubtitle}>
            Find the owner's manual for your motorcycle.
          </Text>

          <Button
            title="Find Owner's Manual"
            onPress={() => findOwnersManual(make, model, year)}
          />
        </View>

        <Field
          label="Current mileage"
          value={currentMileage}
          onChangeText={setCurrentMileage}
          placeholder="12500"
          keyboardType="number-pad"
          helper="Update this as you ride so mileage reminders remain accurate."
        />
        <Field
          label="License plate"
          value={licensePlate}
          onChangeText={setLicensePlate}
          placeholder="Optional"
        />
        <Field
          label="Purchase Date (MM/DD/YYYY)"
          value={purchaseDate}
          onChangeText={setPurchaseDate}
          placeholder="Optional: MM/DD/YYYY"
        />
        <Button title="Save motorcycle" onPress={handleSave} />

        <View style={styles.dangerZone}>
          <Text style={styles.dangerZoneTitle}>Reset app</Text>
          <Text style={styles.cardBody}>
            This permanently removes the motorcycle profile and all maintenance
            records from this device.
          </Text>
          <Button title="Delete all app data" onPress={onReset} kind="danger" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
