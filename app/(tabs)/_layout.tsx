import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function RootLayout() {
  // 1. Load the Icon Font explicitly
  const [loaded, error] = useFonts({
    ...Ionicons.font,
  });

  // 2. Handle errors if fonts fail
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  // 3. Show a spinner while fonts load (prevents the "Square" glitch)
  if (!loaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="menu" options={{ presentation: 'modal' }} />
      <Stack.Screen name="ai-chat" options={{ presentation: 'modal' }} />
    </Stack>
  );
}