import 'react-native-gesture-handler';
import React, { useCallback, useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Geist_400Regular, Geist_500Medium, Geist_600SemiBold } from '@expo-google-fonts/geist';
import * as Notifications from 'expo-notifications';

import { WelcomeScreen } from './screens/WelcomeScreen';
import { OnboardingValueScreen } from './screens/OnboardingValueScreen';
import { OnboardingTimeScreen } from './screens/OnboardingTimeScreen';
import { HomeScreen } from './screens/HomeScreen';
import { SustainedScreen } from './screens/SustainedScreen';
import { CompleteScreen } from './screens/CompleteScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { LoudnessTargetScreen } from './screens/LoudnessTargetScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { useSettings } from './hooks/useSettings';
import { colors } from './theme/tokens';

// Tab bar icon helpers
import { Text, StyleSheet } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  const icons: Record<string, string> = {
    Today: focused ? '⌂' : '⌂',
    Progress: '↗',
    Library: '☷',
    Settings: '⊙',
  };
  return (
    <View style={tabStyles.iconWrap}>
      <Text style={[tabStyles.icon, focused && tabStyles.iconActive]}>{icons[name] ?? '·'}</Text>
      <Text style={[tabStyles.label, focused && tabStyles.labelActive]}>{name}</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: 'rgba(241,237,228,0.92)',
          borderTopColor: colors.line,
          height: 84,
          paddingBottom: 24,
        },
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
      })}
    >
      <Tab.Screen name="Today" component={HomeScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
      <Tab.Screen name="Library" component={LibraryPlaceholder} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

function LibraryPlaceholder() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: 'Geist_500Medium', color: colors.muted, fontSize: 16 }}>Coming soon</Text>
    </View>
  );
}

function RootNavigator() {
  const { settings, loaded } = useSettings();

  if (!loaded) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.muted} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      {!settings.onboarded ? (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="OnboardingValue" component={OnboardingValueScreen} />
          <Stack.Screen name="OnboardingTime" component={OnboardingTimeScreen} />
        </>
      ) : null}
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="Sustained" component={SustainedScreen} options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="Complete" component={CompleteScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="LoudnessTarget" component={LoudnessTargetScreen} options={{ animation: 'slide_from_right' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({ Geist_400Regular, Geist_500Medium, Geist_600SemiBold });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.paper }} />
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const tabStyles = StyleSheet.create({
  iconWrap: { alignItems: 'center', gap: 2 },
  icon: { fontSize: 20, color: colors.muted2 },
  iconActive: { color: colors.ink },
  label: { fontFamily: 'Geist_500Medium', fontSize: 11, color: colors.muted2, letterSpacing: -0.05 },
  labelActive: { color: colors.ink, fontFamily: 'Geist_600SemiBold' },
});
