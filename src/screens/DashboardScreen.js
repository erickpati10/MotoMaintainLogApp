import React, { useMemo } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import {
  formatDate,
  formatMileage,
  formatNumber,
  getDueStatus,
  getDueSummary,
  getScheduledServices,
  getReminderScore,
  getServiceIcon,
} from "../utils";
import { Button, EmptyState, SectionTitle } from "../components";
import { styles } from "../styles";
import { findOwnersManual, getOwnersManual } from "../services/manualService";
function OverviewCard({ tone, icon, number, label, description, onPress }) {
  const cardTone =
    tone === "green"
      ? styles.overviewGreen
      : tone === "amber"
        ? styles.overviewAmber
        : styles.overviewBlue;
  const iconTone =
    tone === "green"
      ? styles.overviewIconGreen
      : tone === "amber"
        ? styles.overviewIconAmber
        : styles.overviewIconBlue;
  const textTone =
    tone === "green"
      ? styles.overviewGreenText
      : tone === "amber"
        ? styles.overviewAmberText
        : styles.overviewBlueText;
  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      onPress={onPress}
      style={({ pressed }) => [
        styles.overviewCard,
        cardTone,
        pressed && onPress ? styles.pressed : undefined,
      ]}
    >
      <View style={[styles.overviewIconCircle, iconTone]}>
        <Text style={[styles.overviewIconText, textTone]}>{icon}</Text>
      </View>
      <Text style={[styles.overviewNumber, textTone]}>{number}</Text>
      <Text style={[styles.overviewLabel, textTone]}>{label}</Text>
      <Text style={styles.overviewDescription} numberOfLines={3}>
        {description}
      </Text>
    </Pressable>
  );
}
function getProgress(record, currentMileage) {
  if (record.nextDueMileage === null) return 0;
  const interval = record.nextDueMileage - record.mileage;
  if (interval <= 0) return 0;
  return Math.max(0, Math.min(1, (currentMileage - record.mileage) / interval));
}
function getRecentTone(index) {
  if (index % 3 === 0) return styles.recentIconGreen;
  if (index % 3 === 1) return styles.recentIconBlue;
  return styles.recentIconAmber;
}
export function DashboardScreen({
  data,
  onAdd,
  onOpenHistory,
  onOpenProfile,
  onOpenReminders,
  onSchedule,
}) {
  const latest = useMemo(
    () => getScheduledServices(data.records, data.reminders),
    [data.records, data.reminders],
  );
  const reminders = useMemo(
    () =>
      latest
        .filter(
          (record) =>
            getDueStatus(record, data.profile.currentMileage) !== "none",
        )
        .sort(
          (a, b) =>
            getReminderScore(a, data.profile.currentMileage) -
            getReminderScore(b, data.profile.currentMileage),
        ),
    [data.profile.currentMileage, latest],
  );
  const overdue = reminders.filter(
    (record) => getDueStatus(record, data.profile.currentMileage) === "overdue",
  );
  const upcoming = reminders.filter((record) => {
    const status = getDueStatus(record, data.profile.currentMileage);
    return status === "soon" || status === "future";
  });
  const nextMaintenance = reminders[0] ?? null;
  const progress =
    nextMaintenance && !nextMaintenance.independent
      ? getProgress(nextMaintenance, data.profile.currentMileage)
      : 0;

  const interval =
    nextMaintenance &&
    !nextMaintenance.independent &&
    nextMaintenance.nextDueMileage !== null
      ? nextMaintenance.nextDueMileage - nextMaintenance.mileage
      : null;

  const riddenSinceService =
    nextMaintenance && !nextMaintenance.independent
      ? Math.max(0, data.profile.currentMileage - nextMaintenance.mileage)
      : 0;
  const bikeName = [data.profile.make, data.profile.model]
    .filter(Boolean)
    .join(" ");
  const recentRecords = [...data.records]
    .sort((a, b) => {
      const dateCompare = b.date.localeCompare(a.date);
      return dateCompare || b.createdAt.localeCompare(a.createdAt);
    })
    .slice(0, 3);
  const nextStatus = nextMaintenance
    ? getDueStatus(nextMaintenance, data.profile.currentMileage)
    : "none";
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.screenContent}
    >
      <View style={styles.brandHeader}>
        <View style={styles.brandGroup}>
          <View style={styles.logoShield}>
            <Text style={styles.logoBike}>⌁</Text>
          </View>
          <View>
            <View style={styles.brandLine}>
              <Text style={styles.brandMoto}>Moto</Text>
              <Text style={styles.brandMaintain}>Maintain Log</Text>
            </View>
            <Text style={styles.brandTagline}>
              Ride smart. Maintain better.
            </Text>
          </View>
        </View>
        <Pressable
          accessibilityLabel="Add maintenance"
          accessibilityRole="button"
          onPress={onAdd}
          style={({ pressed }) => [styles.addCircle, pressed && styles.pressed]}
        >
          <Text style={styles.addCircleText}>+</Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onOpenProfile}
        style={({ pressed }) => [styles.bikeCard, pressed && styles.pressed]}
      >
        <View style={styles.bikeImageWrap}>
          <Image
            source={
              data.profile.photoUri
                ? { uri: data.profile.photoUri }
                : require("../../assets/ktm-duke-390.png")
            }
            resizeMode={data.profile.photoUri ? "cover" : "contain"}
            style={[
              styles.bikeImage,
              data.profile.photoUri ? styles.bikeUserImage : undefined,
            ]}
          />
        </View>
        <View style={styles.bikeInfo}>
          <Text style={styles.bikeTitle} numberOfLines={2}>
            {bikeName || "Add your motorcycle"}
          </Text>
          <Text style={styles.bikeNickname} numberOfLines={1}>
            {data.profile.nickname || "My Motorcycle"}
          </Text>
          <View style={styles.bikeMetaLine}>
            <Text style={styles.bikeMetaIcon}>▣</Text>
            <Text style={styles.bikeMetaText}>
              {data.profile.year || "Year not set"}
            </Text>
          </View>
          <View style={styles.bikeMetaLine}>
            <Text style={styles.bikeMetaIcon}>◴</Text>
            <Text style={styles.bikeMetaText}>
              {formatMileage(data.profile.currentMileage)}
            </Text>
          </View>
          <View style={styles.bikeMetaLine}>
            <Text style={styles.bikeMetaIcon}>▤</Text>
            <Text style={styles.bikeMetaText} numberOfLines={1}>
              {data.profile.licensePlate || "Plate not set"}
            </Text>
          </View>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Pressable>

      <Pressable
        onPress={() =>
          findOwnersManual(
            data.profile.make,
            data.profile.model,
            data.profile.year,
          )
        }
        style={{
          backgroundColor: "#121E2D",
          borderColor: "#1677ED",
          borderWidth: 1,
          borderRadius: 16,
          padding: 16,
          marginTop: 12,
          marginBottom: 20,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 28,
            color: "#5AA8FF",
            marginRight: 14,
          }}
        >
          📖
        </Text>

        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: "#F6F7F9",
              fontSize: 17,
              fontWeight: "700",
            }}
          >
            Owner's Manual
          </Text>

          <Text
            style={{
              color: "#969CA5",
              fontSize: 13,
              marginTop: 4,
            }}
          >
            {data.profile.year} {data.profile.make} {data.profile.model}
          </Text>

          <Text
            style={{
              color: "#5AA8FF",
              fontSize: 12,
              marginTop: 4,
            }}
          >
            {getOwnersManual(
              data.profile.make,
              data.profile.model,
              data.profile.year,
            )
              ? "View manual"
              : "Manual not available"}
          </Text>
        </View>

        <Text
          style={{
            color: "#5AA8FF",
            fontSize: 26,
          }}
        >
          ›
        </Text>
      </Pressable>

      <SectionTitle title="Overview" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.overviewScroll}
        contentContainerStyle={styles.overviewContent}
      >
        <OverviewCard
          tone="green"
          icon="✓"
          number={upcoming.length}
          label="Upcoming"
          description={
            upcoming[0]
              ? `Next: ${upcoming[0].serviceType}\n${getDueSummary(upcoming[0], data.profile.currentMileage)}`
              : "No upcoming service scheduled"
          }
          onPress={onOpenReminders}
        />
        <OverviewCard
          tone="amber"
          icon="◷"
          number={overdue.length}
          label="Overdue"
          description={
            overdue[0]
              ? `${overdue[0].serviceType}\n${getDueSummary(overdue[0], data.profile.currentMileage)}`
              : "Nothing is overdue"
          }
          onPress={onOpenReminders}
        />
        <OverviewCard
          tone="blue"
          icon="⌁"
          number={data.records.length}
          label="Total Records"
          description="Maintenance records saved"
          onPress={onOpenHistory}
        />
      </ScrollView>

      <SectionTitle title="Next Maintenance" />
      {nextMaintenance ? (
        <Pressable
          accessibilityRole="button"
          onPress={onOpenReminders}
          style={({ pressed }) => [styles.nextCard, pressed && styles.pressed]}
        >
          <View style={styles.nextCardRow}>
            <View style={styles.serviceIconCircle}>
              <Text style={styles.serviceIcon}>
                {getServiceIcon(nextMaintenance.serviceType)}
              </Text>
            </View>
            <View style={styles.nextMain}>
              <View style={styles.nextTitleRow}>
                <Text style={styles.nextTitle} numberOfLines={1}>
                  {nextMaintenance.serviceType}
                </Text>
                <View
                  style={[
                    styles.statusPill,
                    nextStatus === "soon" && styles.statusPillWarning,
                    nextStatus === "overdue" && styles.statusPillDanger,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusPillText,
                      nextStatus === "soon" && styles.statusPillWarningText,
                      nextStatus === "overdue" && styles.statusPillDangerText,
                    ]}
                    numberOfLines={1}
                  >
                    {getDueSummary(
                      nextMaintenance,
                      data.profile.currentMileage,
                    )}
                  </Text>
                </View>
              </View>
              <Text style={styles.nextInterval}>
                {interval && interval > 0
                  ? `Every ${formatMileage(interval)}`
                  : nextMaintenance.nextDueDate
                    ? `Due ${formatDate(nextMaintenance.nextDueDate)}`
                    : "Scheduled service"}
              </Text>
              {interval && interval > 0 ? (
                <>
                  <View style={styles.progressTrack}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${progress * 100}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.progressText}>
                    <Text style={styles.progressStrong}>
                      {formatNumber(riddenSinceService)}
                    </Text>{" "}
                    / {formatNumber(interval)} mi
                  </Text>
                </>
              ) : null}
            </View>
            <Text style={styles.recentChevron}>›</Text>
          </View>
        </Pressable>
      ) : (
        <View>
          <EmptyState
            title="No next maintenance scheduled"
            body="Schedule your next service by date or mileage."
          />

          <View style={{ marginTop: 12 }}>
            <Button title="+ Schedule Maintenance" onPress={onSchedule} />
          </View>
        </View>
      )}

      <View
        style={{
          marginTop: 12,
          marginBottom: 12,
        }}
      >
        <Button title="+ Schedule Maintenance" onPress={onSchedule} />
      </View>

      <SectionTitle
        title="Recent Maintenance"
        action={
          data.records.length ? (
            <Pressable onPress={onOpenHistory}>
              <Text style={styles.linkText}>View All</Text>
            </Pressable>
          ) : undefined
        }
      />
      {recentRecords.length === 0 ? (
        <View>
          <EmptyState
            title="No maintenance records yet"
            body="Add your first completed maintenance record."
          />

          <View style={{ marginTop: 12 }}>
            <Button title="+ Add Maintenance" onPress={onAdd} />
          </View>
        </View>
      ) : (
        <View style={styles.recentContainer}>
          {recentRecords.map((record, index) => (
            <Pressable
              key={record.id}
              onPress={onOpenHistory}
              style={({ pressed }) => [
                styles.recentRow,
                index > 0 && styles.recentSeparator,
                pressed && styles.pressed,
              ]}
            >
              <View style={[styles.recentIconCircle, getRecentTone(index)]}>
                <Text style={styles.recentIconText}>
                  {getServiceIcon(record.serviceType)}
                </Text>
              </View>
              <View style={styles.recentMain}>
                <Text style={styles.recentTitle}>{record.serviceType}</Text>
                <Text style={styles.recentMeta}>
                  {formatDate(record.date)} • {formatMileage(record.mileage)}
                </Text>
              </View>
              <Text style={styles.recentChevron}>›</Text>
            </Pressable>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
