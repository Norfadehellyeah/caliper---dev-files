import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* 1. The Tabs (Home, Favorites, Explore) */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      
      {/* 2. Other Screens (They stack on top, hiding the tabs) */}
      <Stack.Screen name="menu" options={{ presentation: 'modal' }} />
      <Stack.Screen name="ai-chat" options={{ presentation: 'modal' }} />
    </Stack>
  );
}