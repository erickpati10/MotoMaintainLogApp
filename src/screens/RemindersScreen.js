import React, { useMemo } from "react";

import { ScrollView, Text, View } from "react-native";

import {
  getDueStatus,
  getDueSummary,
  getScheduledServices,
  getReminderScore,
  getServiceIcon,
} from "../utils";

import { Button, EmptyState, SectionTitle } from "../components";

import { styles } from "../styles";

export function RemindersScreen({
  records,
  scheduled,
  currentMileage,
  onSchedule,
  onEdit,
  onDelete,
}) {
  const reminders = useMemo(
    () =>
      getScheduledServices(records, scheduled)
        .filter((record) => getDueStatus(record, currentMileage) !== "none")
        .sort(
          (a, b) =>
            getReminderScore(a, currentMileage) -
            getReminderScore(b, currentMileage),
        ),
    [currentMileage, records, scheduled],
  );

  const overdue = reminders.filter(
    (record) => getDueStatus(record, currentMileage) === "overdue",
  );

  const upcoming = reminders.filter(
    (record) => getDueStatus(record, currentMileage) !== "overdue",
  );

  const renderReminder = (record) => {
    const status = getDueStatus(record, currentMileage);

    return (
      <View
        key={record.id}
        style={[
          styles.card,
          status === "overdue" ? styles.overdueCard : styles.soonCard,
        ]}
      >
        <View style={styles.recordHeader}>
          <View style={styles.recordIconCircle}>
            <Text style={styles.recordIconText}>
              {getServiceIcon(record.serviceType)}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.cardTitle}>{record.serviceType}</Text>

              <View
                style={[
                  styles.badge,
                  status === "overdue"
                    ? styles.badgeDanger
                    : styles.badgeWarning,
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    status === "overdue"
                      ? styles.badgeDangerText
                      : styles.badgeWarningText,
                  ]}
                >
                  {status === "overdue" ? "OVERDUE" : "UPCOMING"}
                </Text>
              </View>
            </View>

            <Text style={[styles.cardBody, { marginTop: 5 }]}>
              {getDueSummary(record, currentMileage)}
            </Text>

            {!!record.notes && (
              <Text style={styles.cardBody}>{record.notes}</Text>
            )}
          </View>
        </View>

        {record.independent && (
          <View style={styles.formActions}>
            <View style={styles.flexButton}>
              <Button
                title="Edit"
                kind="secondary"
                onPress={() => onEdit(record)}
              />
            </View>

            <View style={styles.flexButton}>
              <Button
                title="Delete"
                kind="danger"
                onPress={() => onDelete(record)}
              />
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.screenContent}
    >
      <Text style={styles.pageTitle}>Reminders</Text>

      <Text style={styles.pageSubtitle}>
        Manage your upcoming motorcycle maintenance.
      </Text>

      <View style={{ marginBottom: 16 }}>
        <Button title="+ Schedule Maintenance" onPress={onSchedule} />
      </View>

      {reminders.length === 0 ? (
        <EmptyState
          title="No reminders yet"
          body="Schedule a service by mileage or date."
        />
      ) : (
        <>
          {overdue.length > 0 && (
            <>
              <SectionTitle title={`Overdue (${overdue.length})`} />
              {overdue.map(renderReminder)}
            </>
          )}

          {upcoming.length > 0 && (
            <>
              <SectionTitle title={`Upcoming (${upcoming.length})`} />
              {upcoming.map(renderReminder)}
            </>
          )}
        </>
      )}
    </ScrollView>
  );
}
