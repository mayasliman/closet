
import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
} from 'react-native';
import { Link, router } from 'expo-router';

import ClothingCard from '../../components/ClothingCard';
import { ClothesContext } from '../../context/ClothesContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import { colors, serifFont } from '../../constants/theme';

const ClothesScreen = () => {
  const {
    clothes,
    loading,
    error,
    refreshClothes,
  } = useContext(ClothesContext);

  const {
    isFavorite,
    toggleFavorite,
  } = useContext(FavoritesContext);


  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();

  const filteredClothes = clothes.filter(
    (item) =>
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.color.toLowerCase().includes(query)
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Wardrobe</Text>
          <Text style={styles.subtitle}>
            Tap an item for details
          </Text>
        </View>

        <Link href="/add" asChild>
          <Pressable style={styles.addButton}>
            <Text style={styles.addButtonText}>
              ADD CLOTHING +
            </Text>
          </Pressable>
        </Link>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search your wardrobe"
        placeholderTextColor={colors.placeholder}
        value={search}
        onChangeText={setSearch}
      />

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      <FlatList
        data={filteredClothes}
        renderItem={({ item }) => (
          <ClothingCard
            item={item}
            onPress={() => router.push(`/clothing/${item.id}`)}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        refreshing={loading}
        onRefresh={refreshClothes}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {loading
              ? 'Loading your wardrobe...'
              : error !== ''
                ? 'Could not load your wardrobe. Pull down to try again.'
                : clothes.length === 0
                  ? 'Your wardrobe is empty. Add your first clothing item!'
                  : 'No items match your search.'}
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 15,
    paddingTop: 70,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 7,
    paddingBottom: 18,
    marginBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 28,
    fontFamily: serifFont,
    fontWeight: '400',
    color: colors.text,
  },
  subtitle: {
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 6,
  },
  addButton: {
    borderWidth: 1,
    borderColor: colors.text,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 2,
  },
  addButtonText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  search: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 12,
    paddingHorizontal: 7,
    marginBottom: 14,
    fontSize: 14,
    color: colors.text,
  },
  list: {
    paddingBottom: 30,
  },
  empty: {
    textAlign: 'center',
    marginTop: 60,
    color: colors.muted,
    fontSize: 12,
    letterSpacing: 0.5,
    lineHeight: 20,
  },
  error: {
    color: colors.danger,
    fontSize: 12,
    marginHorizontal: 7,
    marginBottom: 10,
  },
});

export default ClothesScreen;
