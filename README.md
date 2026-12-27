# Closet

Closet is een mobiele app waarmee je je eigen kleerkast digitaal kunt bijhouden. Je kunt kledingstukken toevoegen met een naam, categorie, kleur en foto. Zo heb je al je kleding overzichtelijk op één plek.

De app is gemaakt met React Native en Expo voor het vak Webframeworks.

## Functies
- Kledingstukken toevoegen en verwijderen
- Zoeken op naam, categorie of kleur
- Kledingstukken als favoriet bewaren op je toestel
- Een foto van een kledingstuk delen
- Een dagelijkse herinnering krijgen om 18:00

## Technologie
- React Native en Expo
- Expo Router voor de navigatie
- Context en FlatList
- AsyncStorage om favorieten lokaal te bewaren
- Supabase voor het opslaan van kledingstukken en foto's
- Expo ImagePicker, Notifications, Sharing en FileSystem

## De app starten
1. Voer `npm install` uit om de nodige packages te installeren.
2. Maak in de hoofdmap een bestand `.env.local` aan met je Supabase-gegevens:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=...
   EXPO_PUBLIC_SUPABASE_KEY=...
   ```

3. Start de app met:

   ```bash
   npx expo start
   ```

4. Open de app op je smartphone via Expo Go.

## Supabase
De app gebruikt een tabel `clothes` met de velden `id`, `name`, `category`, `color`, `image_url` en `created_at`.

Daarnaast is er een Storage-bucket `clothes` waarin de foto's worden opgeslagen. Hiervoor moeten de juiste policies ingesteld zijn.
