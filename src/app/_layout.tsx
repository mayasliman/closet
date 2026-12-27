import React from 'react';
import { Stack } from 'expo-router';

import { ClothesProvider } from '../context/ClothesContext';
import { FavoritesProvider } from '../context/FavoritesContext';

export default function RootLayout() {
  return (
    <ClothesProvider>
      <FavoritesProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="(tabs)" />
<Stack.Screen name="add" options={{ presentation: 'modal' }} />          <Stack.Screen name="clothing/[id]" />
        </Stack>
      </FavoritesProvider>
    </ClothesProvider>
  );
}