
import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { router } from 'expo-router';

import ClothingCard from '../../components/ClothingCard';
import { ClothesContext } from '../../context/ClothesContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import { serifFont } from '../../constants/theme';

const FavoritesScreen = () => {

  const {
    clothes,
    loading: clothesLoading,
    error,
  } = useContext(ClothesContext);

  const {
    favorites,
    loading: favoritesLoading,
    isFavorite,
    toggleFavorite,
  } = useContext(FavoritesContext);

  const loading = clothesLoading || favoritesLoading;

  const favoriteClothes = clothes.filter((item) =>
    favorites.includes(item.id)
  );

  const renderEmptyMessage = () => {
    if (loading) {
      return (
        <Text style={styles.emptyText}>
          Loading favorites...
        </Text>
      );
    }

    if (error) {
      return (
        <Text style={styles.errorText}>
          {error}
        </Text>
      );
    }

    return (
      <Text style={styles.emptyText}>
        You haven't added any favorites yet.
      </Text>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Favorites
        </Text>

        <Text style={styles.subtitle}>
          Your favorite pieces in one place.
        </Text>
      </View>

      <FlatList
        data={error ? [] : favoriteClothes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ClothingCard
            item={item}
            onPress={() =>
              router.push(`/clothing/${item.id}`)
            }
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() =>
              toggleFavorite(item.id)
            }
          />
        )}
        ListEmptyComponent={renderEmptyMessage}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAF9',
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 70,
    paddingBottom: 25,
  },
  title: {
    fontSize: 28,
    fontFamily: serifFont,
    fontWeight: '400',
    color: '#171717',
    marginBottom: 8,
  },
    subtitle: {
    fontSize: 10,
    color: '#777777',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 40,
    flexGrow: 1,
  },
  row: {
    marginBottom: 18,
  },
  emptyText: {
    color: '#777777',
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 40,
  },
  errorText: {
    color: '#B42318',
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 40,
  },
});

export default FavoritesScreen;
