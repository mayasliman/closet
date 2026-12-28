import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
} from 'react-native';

import { Clothing } from '../types';
import { colors } from '../constants/theme';

interface ClothingCardProps {
  item: Clothing;
  onPress: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const ClothingCard = ({
  item,
  onPress,
  isFavorite,
  onToggleFavorite,
}: ClothingCardProps) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {item.image_url ? (
        <Image
          source={{ uri: item.image_url }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>No photo</Text>
        </View>
      )}

      <Pressable
        style={styles.heartButton}
        onPress={onToggleFavorite}
      >
        <Text style={styles.heartText}>
          {isFavorite ? '♥' : '♡'}
        </Text>
      </Pressable>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>

        <Text style={styles.category}>
          {item.category}
        </Text>

        <Text style={styles.color}>
          {item.color}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
card: {
  flex: 1,
  maxWidth: '50%',
  backgroundColor: colors.white,
  margin: 7,
  borderRadius: 4,
  padding: 8,
  borderWidth: StyleSheet.hairlineWidth,
  borderColor: colors.border,
  shadowColor: colors.text,
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.06,
  shadowRadius: 12,
  elevation: 2,
},
    image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 2,
    resizeMode: 'cover',
    backgroundColor: colors.imageBackground,
  },
  placeholder: {
    aspectRatio: 1,
    borderRadius: 2,
    backgroundColor: colors.imageBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: colors.muted,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  heartButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartText: {
    fontSize: 18,
    color: colors.text,
  },
  info: {
    paddingHorizontal: 4,
    paddingTop: 14,
    paddingBottom: 6,
  },
  name: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text,
    letterSpacing: 0.3,
  },
  category: {
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 5,
  },
  color: {
    fontSize: 10,
    color: colors.subtle,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 2,
  },
});

export default ClothingCard;