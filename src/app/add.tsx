import { useContext, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';

import { colors, serifFont } from '../constants/theme';
import { ClothesContext } from '../context/ClothesContext';

const CATEGORIES = [
  'Tops',
  'Trousers',
  'Dresses',
  'Outerwear',
  'Shoes',
  'Accessories',
];

const AddScreen = () => {

  const { addNewClothing } = useContext(ClothesContext);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [color, setColor] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission required',
          'Please allow access to your photo library.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Could not open your photo library.'
      );
      console.error(error);
    }
  };

  const saveClothing = async () => {
    if (
      name.trim() === '' ||
      category.trim() === '' ||
      color.trim() === ''
    ) {
      Alert.alert(
        'Missing information',
        'Please fill in the name, category and colour.'
      );
      return;
    }

 try {
  setSaving(true);

  const message = await addNewClothing(
    {
      name: name.trim(),
      category: category.trim(),
      color: color.trim(),
      image_url: null,
    },
    image
  );

  if (message) {
    Alert.alert('Error', message);
    return;
  }

  Alert.alert('Success', 'Clothing item added successfully!');
  router.back();
} catch (error) {
  Alert.alert('Error', 'Could not save your clothing item. Please try again.');
} finally {
  setSaving(false);
}
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>Add Clothing</Text>

        <Text style={styles.subtitle}>
          Add a new piece to your wardrobe
        </Text>

        <Pressable
          style={styles.imageButton}
          onPress={pickImage}
        >
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.image}
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imageIcon}>＋</Text>
              <Text style={styles.imageText}>Add a photo</Text>
            </View>
          )}
        </Pressable>

        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. White shirt"
          placeholderTextColor={colors.placeholder}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Category</Text>
        <View style={styles.chipRow}>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setCategory(cat)}
              style={[
                styles.chip,
                category === cat && styles.chipSelected,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  category === cat && styles.chipTextSelected,
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Colour</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. White"
          placeholderTextColor={colors.placeholder}
          value={color}
          onChangeText={setColor}
        />

        <Pressable
          style={[styles.saveButton, saving && styles.disabledButton]}
          onPress={saveClothing}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.saveText}>Save Item</Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 28,
    paddingTop: 65,
    paddingBottom: 50,
  },
  backButton: {
    marginBottom: 30,
  },
  backText: {
    fontSize: 11,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  title: {
    fontSize: 32,
    fontFamily: serifFont,
    fontWeight: '400',
    color: colors.text,
  },
    keyboardContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  subtitle: {
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 8,
    marginBottom: 32,
  },
  imageButton: {
    height: 230,
    backgroundColor: colors.white,
    borderRadius: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: 34,
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageIcon: {
    fontSize: 30,
    color: colors.muted,
  },
  imageText: {
    color: colors.muted,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.text,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
    marginBottom: 26,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
    marginBottom: 26,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 2,
    paddingVertical: 9,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
  },
  chipSelected: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  chipText: {
    fontSize: 11,
    color: colors.text,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  chipTextSelected: {
    color: colors.white,
  },
  saveButton: {
    backgroundColor: colors.text,
    paddingVertical: 18,
    borderRadius: 2,
    alignItems: 'center',
    marginTop: 10,
  },
  saveText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  disabledButton: {
    opacity: 0.6,
  },
});

export default AddScreen;