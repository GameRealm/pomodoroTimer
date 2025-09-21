import { Stack } from 'expo-router';
import React from 'react';
import { TimerProvider } from './(tabs)/TimerContext';

export default function RootLayout() {
  return (
    <TimerProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown:false }} />
      </Stack>
    </TimerProvider>
  );
}
