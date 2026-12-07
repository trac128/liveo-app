import React from 'react';
import { View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { Role } from '@/types';
import { useAppState } from '@/state/AppState';
import { useTheme } from '@/theme/ThemeProvider';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

interface TabMeta { title: string; icon: IconName; iconActive: IconName }

/** Same five slots for everyone; the centre and fourth tabs adapt to the account type. */
const centre: Record<Role, TabMeta> = {
  customer: { title: 'Live', icon: 'radio-outline', iconActive: 'radio' },
  seller: { title: 'Go Live', icon: 'videocam-outline', iconActive: 'videocam' },
  creator: { title: 'Go Live', icon: 'videocam-outline', iconActive: 'videocam' },
  admin: { title: 'Go Live', icon: 'videocam-outline', iconActive: 'videocam' },
};
const fourth: Record<Role, TabMeta> = {
  customer: { title: 'Wishlist', icon: 'heart-outline', iconActive: 'heart' },
  seller: { title: 'Dashboard', icon: 'stats-chart-outline', iconActive: 'stats-chart' },
  creator: { title: 'Earnings', icon: 'wallet-outline', iconActive: 'wallet' },
  admin: { title: 'Dashboard', icon: 'stats-chart-outline', iconActive: 'stats-chart' },
};

export default function TabsLayout() {
  const { colors } = useTheme();
  const { role } = useAppState();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, height: 64, paddingTop: 6, paddingBottom: 8 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'home' : 'home-outline'} size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="explore"
        options={{ title: 'Explore', tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'compass' : 'compass-outline'} size={23} color={color} /> }}
      />
      <Tabs.Screen
        name="live"
        options={{
          title: centre[role].title,
          tabBarIcon: ({ focused }) => (
            <View style={{ marginTop: -14 }}>
              <LinearGradient colors={[colors.primary, colors.accent]} style={{ width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', borderWidth: focused ? 2 : 0, borderColor: colors.surface }}>
                <Ionicons name={focused ? centre[role].iconActive : centre[role].icon} size={23} color="#fff" />
              </LinearGradient>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{ title: fourth[role].title, tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? fourth[role].iconActive : fourth[role].icon} size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? 'person' : 'person-outline'} size={22} color={color} /> }}
      />
    </Tabs>
  );
}
