import { Platform } from 'react-native';

export const serifFont = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'serif',
});

export const colors = {
  text: '#171717',
  muted: '#777777',
  subtle: '#999999',
  placeholder: '#AAAAAA',
  background: '#FAFAF9',
  white: '#FFFFFF',
  border: '#E4E3E0',
  imageBackground: '#EEEEEC',
  danger: '#A94442',
  overlay: 'rgba(255,255,255,0.9)',
};
