import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { formatCurrency, formatDate, formatMileage, getDueStatus, getDueSummary, getServiceIcon, } from '../utils';
import { colors } from '../theme';
import { EmptyState } from '../components';
import { styles } from '../styles';
export function HistoryScreen({ records, currentMileage, onAdd, onEdit, onDelete, }) {
    const [search, setSearch] = useState('');
    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();
        return [...records]
            .filter((record) => {
            if (!query)
                return true;
            return [record.serviceType, record.shop, record.notes]
                .join(' ')
                .toLowerCase()
                .includes(query);
        })
            .sort((a, b) => {
            const dateCompare = b.date.localeCompare(a.date);
            return dateCompare || b.createdAt.localeCompare(a.createdAt);
        });
    }, [records, search]);
    return (<ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.screenContent}>
      <View style={styles.pageHeader}>
        <View>
          <Text style={styles.pageTitle}>Maintenance</Text>
          <Text style={[styles.pageSubtitle, { marginBottom: 0 }]}>Service history</Text>
        </View>
        <Pressable accessibilityLabel="Add maintenance" onPress={onAdd} style={({ pressed }) => [styles.addCircle, pressed && styles.pressed]}>
          <Text style={styles.addCircleText}>+</Text>
        </Pressable>
      </View>

      <TextInput accessibilityLabel="Search maintenance" value={search} onChangeText={setSearch} placeholder="Search service, shop, or notes" placeholderTextColor={colors.textMuted} style={[styles.input, styles.searchInput]}/>

      {filtered.length === 0 ? (<EmptyState title={records.length ? 'No matches found' : 'No maintenance records'} body={records.length
                ? 'Try a different search word.'
                : 'Use the red plus button to create your first record.'}/>) : (filtered.map((record) => {
            const status = getDueStatus(record, currentMileage);
            return (<View key={record.id} style={styles.recordCard}>
              <View style={styles.recordHeader}>
                <View style={styles.recordIconCircle}>
                  <Text style={styles.recordIconText}>
                    {getServiceIcon(record.serviceType)}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.recordTitle}>{record.serviceType}</Text>
                    <Text style={styles.recordCost}>
                      {formatCurrency(record.cost)}
                    </Text>
                  </View>
                  <Text style={styles.recordMeta}>
                    {formatDate(record.date)} • {formatMileage(record.mileage)}
                  </Text>
                </View>
              </View>
              {record.shop ? <Text style={styles.recordMeta}>{record.shop}</Text> : null}
              {record.notes ? <Text style={styles.recordNotes}>{record.notes}</Text> : null}
              {status !== 'none' ? (<View style={styles.dueLine}>
                  <Text style={styles.dueLabel}>Next:</Text>
                  <Text style={styles.dueText}>
                    {getDueSummary(record, currentMileage)}
                  </Text>
                </View>) : null}
              <View style={styles.inlineActions}>
                <Pressable onPress={() => onEdit(record)} style={styles.textButton}>
                  <Text style={styles.textButtonLabel}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => onDelete(record)} style={styles.textButton}>
                  <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
              </View>
            </View>);
        }))}
    </ScrollView>);
}
