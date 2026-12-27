import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';

import { ClothesContext } from '../../context/ClothesContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import { serifFont } from '../../constants/theme';

const ClothingDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    clothes,
    loading,
    deleteExistingClothing,
  } = useContext(ClothesContext);

  const { toggleFavorite, isFavorite, removeFavorite } =
    useContext(FavoritesContext);

  const clothing = clothes.find((item) => item.id === id);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading clothing item...</Text>
      </View>
    );
  }

  if (!clothing) {
    return (
      <View style={styles.center}>
        <Text>Clothing item not found.</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const favorite = isFavorite(clothing.id);

  const shareClothing = async () => {
    if (!clothing.image_url) {
      Alert.alert(
        'No photo',
        'This clothing item has no photo to share.'
      );
      return;
    }

    try {
      const available = await Sharing.isAvailableAsync();

      if (!available) {
        Alert.alert(
          'Not available',
          'Sharing is not supported on this device.'
        );
        return;
      }

      const destination = new File(Paths.cache, `${clothing.id}.jpg`);

      const file = await File.downloadFileAsync(
        clothing.image_url,
        destination,
        { idempotent: true }
      );

      await Sharing.shareAsync(file.uri, {
        mimeType: 'image/jpeg',
        dialogTitle: 'Share clothing item',
      });
    } catch (error) {
      Alert.alert(
        'Error',
        'Could not share the photo. Please try again.'
      );
      console.error(error);
    }
  };

  const confirmDelete = () => {
    const deleteItem = async () => {
      const message = await deleteExistingClothing(clothing.id);

      if (message) {
        Alert.alert('Error', message);
        return;
      }

      removeFavorite(clothing.id);
      router.back();
    };

    Alert.alert(
      'Delete clothing item',
      'Are you sure you want to delete this clothing item?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: deleteItem,
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>← Back</Text>
      </Pressable>

      {clothing.image_url ? (
        <Image
          source={{ uri: clothing.image_url }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            No photo available
          </Text>
        </View>
      )}

      <View style={styles.details}>
        <Text style={styles.name}>{clothing.name}</Text>

        <Text style={styles.info}>
          Category: {clothing.category}
        </Text>

        <Text style={styles.info}>
          Colour: {clothing.color}
        </Text>

        <Pressable
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(clothing.id)}
        >
          <Text style={styles.buttonText}>
            {favorite
              ? '♥ Remove from favorites'
              : '♡ Add to favorites'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.shareButton}
          onPress={shareClothing}
        >
          <Text style={styles.shareText}>
            Share clothing item
          </Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={confirmDelete}
        >
          <Text style={styles.deleteText}>
            Delete clothing item
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAF9',
  },
  backButton: {
    paddingHorizontal: 28,
    paddingTop: 65,
    paddingBottom: 20,
  },
  backText: {
    fontSize: 11,
    color: '#777777',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  image: {
    width: '100%',
    height: 380,
    resizeMode: 'contain',
    backgroundColor: '#EEEEEC',
  },
  placeholder: {
    height: 380,
    backgroundColor: '#EEEEEC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#777777',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  details: {
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 50,
  },
  name: {
    fontSize: 32,
    fontFamily: serifFont,
    fontWeight: '400',
    color: '#171717',
    marginBottom: 20,
  },
  info: {
    fontSize: 11,
    color: '#777777',
    textTransform: 'uppercase',
    letterSpacing: 2,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E4E3E0',
  },
  favoriteButton: {
    backgroundColor: '#171717',
    paddingVertical: 18,
    borderRadius: 2,
    alignItems: 'center',
    marginTop: 32,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  shareButton: {
    borderWidth: 1,
    borderColor: '#171717',
    paddingVertical: 17,
    borderRadius: 2,
    alignItems: 'center',
    marginTop: 12,
  },
  shareText: {
    color: '#171717',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  deleteButton: {
    paddingVertical: 22,
    alignItems: 'center',
    marginTop: 8,
  },
  deleteText: {
    color: '#A94442',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textDecorationLine: 'underline',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAF9',
  },
});

export default ClothingDetailScreen;