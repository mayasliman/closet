import React from 'react';
import { NativeTabs } from 'expo-router/native-tabs';
import { colors } from '../../constants/theme';

export default function TabLayout() {
  return (
    <NativeTabs backgroundColor={colors.background} tintColor={colors.text}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house" md="home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="clothes">
        <NativeTabs.Trigger.Label>My Wardrobe</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="tshirt" md="checkroom" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="favorites">
        <NativeTabs.Trigger.Label>Favorites</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="heart" md="favorite" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}