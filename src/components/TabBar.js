import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from '../styles';
export function TabBar({ active, onChange, }) {
    const tabs = [
        { key: 'dashboard', label: 'Home', icon: '⌂' },
        { key: 'history', label: 'Maintenance', icon: '⌁' },
        { key: 'reminders', label: 'Reminders', icon: '♢' },
        { key: 'profile', label: 'Settings', icon: '⚙' },
    ];
    return (<View style={styles.tabBar}>
      {tabs.map((tab) => {
            const selected = active === tab.key;
            return (<Pressable accessibilityRole="tab" accessibilityState={{ selected }} key={tab.key} onPress={() => onChange(tab.key)} style={styles.tabItem}>
            <Text style={[styles.tabIcon, selected && styles.tabActive]}>
              {tab.icon}
            </Text>
            <Text style={[styles.tabLabel, selected && styles.tabActive]}>
              {tab.label}
            </Text>
          </Pressable>);
        })}
    </View>);
}
