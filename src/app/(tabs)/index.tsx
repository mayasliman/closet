
import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import { Link, router } from 'expo-router';
import * as Notifications from 'expo-notifications';

import { colors, serifFont } from '../../constants/theme';
import { ClothesContext } from '../../context/ClothesContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import ClothingCard from '../../components/ClothingCard';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const HomeScreen = () => {

  const {
    clothes,
    loading,
    error,
  } = useContext(ClothesContext);

  const {
    favorites,
    isFavorite,
    toggleFavorite,
  } = useContext(FavoritesContext);

  const [isLoading, setIsLoading] = useState(false);

  const favoriteCount = clothes.filter((item) =>
    favorites.includes(item.id)
  ).length;

  const enableNotifications = async () => {
    if (Platform.OS === 'web') {
      Alert.alert(
        'Not available on web',
        'Daily reminders are currently available on iOS and Android.'
      );
      return;
    }

    if (isLoading) return;

    try {
      setIsLoading(true);

      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync(
          'daily-reminders',
          {
            name: 'Daily reminders',
            importance: Notifications.AndroidImportance.DEFAULT,
          }
        );
      }

      const permission =
        await Notifications.requestPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission required',
          'Please allow notifications in your phone settings.'
        );
        return;
      }

      await Notifications.cancelAllScheduledNotificationsAsync();

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Time for Closet!',
          body: 'Update your digital wardrobe.',
          data: {
            type: 'closet-daily-reminder',
          },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: 18,
          minute: 0,
          channelId: 'daily-reminders',
        },
      });

      Alert.alert(
        'Reminder set!',
        'You will receive a daily reminder at 6 PM.'
      );
    } catch (error) {
      console.error('Notification scheduling error:', error);

      Alert.alert(
        'Error',
        'The reminder could not be scheduled.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const previewItems = clothes.slice(0, 2);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.logo}>Closet</Text>

      <View style={styles.divider} />

      <Text style={styles.welcome}>
        Your wardrobe, your style.
      </Text>

      <Text style={styles.description}>
        Keep all your favorite pieces in one place.
      </Text>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Recently added
        </Text>

        <Link href="/clothes" asChild>
          <Pressable>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </Link>
      </View>

      {loading ? (
        <Text style={styles.emptyMessage}>
          Loading your wardrobe...
        </Text>
      ) : error ? (
        <Text style={styles.errorMessage}>
          {error}
        </Text>
      ) : previewItems.length === 0 ? (
        <Text style={styles.emptyMessage}>
          Your wardrobe is empty. Add your first clothing item!
        </Text>
      ) : (
        <View style={styles.grid}>
          {previewItems.map((item) => (
            <ClothingCard
              key={item.id}
              item={item}
              onPress={() =>
                router.push(`/clothing/${item.id}`)
              }
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={() =>
                toggleFavorite(item.id)
              }
            />
          ))}
        </View>
      )}

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={styles.number}>
            {clothes.length}
          </Text>

          <Text style={styles.summaryText}>
            Clothing items
          </Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={styles.number}>
            {favoriteCount}
          </Text>

          <Text style={styles.summaryText}>
            Favorites
          </Text>
        </View>
      </View>

      <Link href="/clothes" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            View my wardrobe →
          </Text>
        </Pressable>
      </Link>

      <Link href="/add" asChild>
        <Pressable style={styles.addButton}>
          <Text style={styles.addButtonText}>
            + Add clothing
          </Text>
        </Pressable>
      </Link>

      <Pressable
        style={[
          styles.notificationButton,
          isLoading && { opacity: 0.5 },
        ]}
        onPress={enableNotifications}
        disabled={isLoading}
      >
        <Text style={styles.notificationText}>
          {isLoading
            ? 'Setting reminder...'
            : 'Set daily reminder'}
        </Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 28,
    paddingTop: 75,
    paddingBottom: 50,
  },
  logo: {
    fontSize: 38,
    fontFamily: serifFont,
    fontWeight: '400',
    color: colors.text,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 10,
    marginBottom: 20,
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: colors.text,
    alignSelf: 'center',
    marginBottom: 40,
  },
  welcome: {
    fontSize: 27,
    fontFamily: serifFont,
    fontWeight: '400',
    lineHeight: 36,
    color: colors.text,
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: colors.muted,
    letterSpacing: 0.4,
    marginBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
    marginBottom: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.text,
    textTransform: 'uppercase',
    letterSpacing: 2.5,
  },
  seeAll: {
    fontSize: 11,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  grid: {
    flexDirection: 'row',
    marginBottom: 36,
  },
  emptyMessage: {
    color: colors.muted,
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 30,
    marginBottom: 36,
  },
  errorMessage: {
    color: colors.danger,
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 30,
    marginBottom: 36,
  },
  summary: {
    flexDirection: 'row',
    paddingVertical: 26,
    marginBottom: 36,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  number: {
    fontSize: 32,
    fontFamily: serifFont,
    fontWeight: '400',
    color: colors.text,
  },
  summaryText: {
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 6,
  },
  button: {
    backgroundColor: colors.text,
    paddingVertical: 18,
    borderRadius: 2,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  addButton: {
    paddingVertical: 17,
    borderRadius: 2,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: colors.text,
  },
  addButtonText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  notificationButton: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  notificationText: {
    color: colors.muted,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textDecorationLine: 'underline',
  },
});

export default HomeScreen;
