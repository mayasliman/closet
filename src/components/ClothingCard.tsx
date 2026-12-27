import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
} from 'react-native';

import { Clothing } from '../types';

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
        hitSlop={8}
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
  backgroundColor: '#FFFFFF',
  margin: 7,
  borderRadius: 4,
  padding: 8,
  borderWidth: StyleSheet.hairlineWidth,
  borderColor: '#E4E3E0',
  shadowColor: '#171717',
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
    backgroundColor: '#EEEEEC',
  },
  placeholder: {
    aspectRatio: 1,
    borderRadius: 2,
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
  heartButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartText: {
    fontSize: 18,
    color: '#171717',
  },
  info: {
    paddingHorizontal: 4,
    paddingTop: 14,
    paddingBottom: 6,
  },
  name: {
    fontSize: 13,
    fontWeight: '500',
    color: '#171717',
    letterSpacing: 0.3,
  },
  category: {
    fontSize: 10,
    color: '#777777',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 5,
  },
  color: {
    fontSize: 10,
    color: '#999999',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 2,
  },
});

export default ClothingCard;