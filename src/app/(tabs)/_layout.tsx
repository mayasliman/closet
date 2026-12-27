import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#171717',
        tabBarInactiveTintColor: '#AAAAAA',
        tabBarStyle: {
          backgroundColor: '#FAFAF9',
          height: 72,
          paddingTop: 8,
          paddingBottom: 10,
          borderTopWidth: 1,
          borderTopColor: '#E4E3E0',
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 9,
          textTransform: 'uppercase',
          letterSpacing: 1.5,
          marginTop: 3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={22} color={color as string} />
          ),
        }}
      />

      <Tabs.Screen
        name="clothes"
        options={{
          title: 'My Wardrobe',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="hanger" size={24} color={color as string} />
          ),
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color }) => (
            <Ionicons name="heart-outline" size={22} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}