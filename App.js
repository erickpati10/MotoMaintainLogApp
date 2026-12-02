import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import {
  clearAppData,
  EMPTY_DATA,
  loadAppData,
  saveAppData,
} from "./src/storage";
import { colors } from "./src/theme";
import { createId, formatDate } from "./src/utils";
import { MaintenanceForm, TabBar } from "./src/components";
import {
  AddScreen,
  DashboardScreen,
  HistoryScreen,
  ProfileScreen,
  RemindersScreen,
} from "./src/screens";
import { styles } from "./src/styles";
import { ScheduleScreen } from "./src/screens/ScheduleScreen";
export default function App() {
  const [data, setData] = useState(EMPTY_DATA);
  const [screen, setScreen] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  const [scheduleDraft, setScheduleDraft] = useState(null);

  const openSchedule = (reminder = null) => {
    setScheduleDraft(reminder);
    setScreen("schedule");
  };

  const saveReminder = (draft) => {
    const reminder = {
      ...draft,
      id: scheduleDraft?.id ?? createId(),
      createdAt: scheduleDraft?.createdAt ?? new Date().toISOString(),
    };

    const reminders = (data.reminders ?? []).filter(
      (item) => item.id !== reminder.id,
    );

    void commit({
      ...data,
      reminders: [reminder, ...reminders],
    });

    setScheduleDraft(null);
    setScreen("reminders");
  };

  const deleteReminder = (reminder) => {
    Alert.alert("Delete Reminder?", reminder.serviceType, [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          void commit({
            ...data,
            reminders: (data.reminders ?? []).filter(
              (item) => item.id !== reminder.id,
            ),
          });
        },
      },
    ]);
  };

  useEffect(() => {
    let active = true;
    loadAppData()
      .then((loaded) => {
        if (active) setData(loaded);
      })
      .catch(() => {
        Alert.alert(
          "Could not load data",
          "The app started with an empty tracker.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  const commit = async (next) => {
    setData(next);
    try {
      await saveAppData(next);
    } catch {
      Alert.alert(
        "Save failed",
        "Your latest change could not be saved on this device.",
      );
    }
  };
  const addRecord = (draft) => {
    const now = new Date().toISOString();
    const record = {
      ...draft,
      id: createId(),
      createdAt: now,
      updatedAt: now,
    };
    const next = {
      ...data,
      profile: {
        ...data.profile,
        currentMileage: Math.max(data.profile.currentMileage, draft.mileage),
      },
      records: [record, ...data.records],
    };
    void commit(next);
    setScreen("dashboard");
    Alert.alert(
      "Maintenance saved",
      `${record.serviceType} was added to your history.`,
    );
  };
  const updateRecord = (draft) => {
    if (!editing) return;
    const updated = {
      ...editing,
      ...draft,
      updatedAt: new Date().toISOString(),
    };
    const next = {
      ...data,
      profile: {
        ...data.profile,
        currentMileage: Math.max(data.profile.currentMileage, draft.mileage),
      },
      records: data.records.map((record) =>
        record.id === editing.id ? updated : record,
      ),
    };
    void commit(next);
    setEditing(null);
  };
  const deleteRecord = (record) => {
    Alert.alert(
      "Delete maintenance record?",
      `${record.serviceType} from ${formatDate(record.date)} will be permanently removed.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            const next = {
              ...data,
              records: data.records.filter((item) => item.id !== record.id),
            };
            void commit(next);
          },
        },
      ],
    );
  };
  const saveProfile = (profile) => {
    void commit({ ...data, profile });
    setScreen("dashboard");
    Alert.alert(
      "Motorcycle saved",
      "Your profile and current mileage were updated.",
    );
  };
  const resetData = () => {
    Alert.alert(
      "Delete everything?",
      "This cannot be undone. All motorcycle and maintenance information will be removed.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete all",
          style: "destructive",
          onPress: async () => {
            try {
              await clearAppData();
              setData(EMPTY_DATA);
              setScreen("dashboard");
            } catch {
              Alert.alert("Reset failed", "The app data could not be removed.");
            }
          },
        },
      ],
    );
  };
  if (loading) {
    return (
      <SafeAreaView style={styles.loadingScreen}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading MotoMaintain...</Text>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={styles.app}>
      <StatusBar style="light" />
      <View style={styles.content}>
        {screen === "dashboard" ? (
          <DashboardScreen
            data={data}
            onAdd={() => setScreen("add")}
            onOpenHistory={() => setScreen("history")}
            onOpenProfile={() => setScreen("profile")}
            onOpenReminders={() => setScreen("reminders")}
            onSchedule={() => openSchedule()}
          />
        ) : null}
        {screen === "history" ? (
          <HistoryScreen
            records={data.records}
            currentMileage={data.profile.currentMileage}
            onAdd={() => setScreen("add")}
            onEdit={setEditing}
            onDelete={deleteRecord}
          />
        ) : null}
        {screen === "add" ? (
          <AddScreen
            onSubmit={addRecord}
            onCancel={() => setScreen("dashboard")}
          />
        ) : null}
        {screen === "reminders" ? (
          <RemindersScreen
            records={data.records}
            scheduled={data.reminders}
            currentMileage={data.profile.currentMileage}
            onSchedule={() => openSchedule()}
            onEdit={openSchedule}
            onDelete={deleteReminder}
          />
        ) : null}
        {screen === "schedule" ? (
          <ScheduleScreen
            key={scheduleDraft?.id ?? "new"}
            initial={scheduleDraft}
            onSave={saveReminder}
            onCancel={() => {
              setScheduleDraft(null);
              setScreen("reminders");
            }}
          />
        ) : null}
        {screen === "profile" ? (
          <ProfileScreen
            profile={data.profile}
            onSave={saveProfile}
            onReset={resetData}
          />
        ) : null}
      </View>
      <TabBar active={screen} onChange={setScreen} />

      <Modal
        visible={Boolean(editing)}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setEditing(null)}
      >
        <SafeAreaView style={styles.modalScreen}>
          <StatusBar style="light" />
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.flex}
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.screenContent}
            >
              <Text style={styles.pageTitle}>Edit maintenance</Text>
              <Text style={styles.pageSubtitle}>
                Update the completed service or its next reminder.
              </Text>
              {editing ? (
                <MaintenanceForm
                  initial={editing}
                  onSubmit={updateRecord}
                  onCancel={() => setEditing(null)}
                  submitLabel="Save changes"
                />
              ) : null}
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}
