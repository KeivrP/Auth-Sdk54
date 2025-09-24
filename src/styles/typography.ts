import { StyleSheet } from 'react-native';

const baseFontFamily = 'System';

export const typography = StyleSheet.create({
  // Headers (H1 - H5)
  h1: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 48,
    lineHeight: 58,
    letterSpacing: 0,
  },
  h2: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: 0,
  },
  h3: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: 0,
  },
  h4: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 0,
  },
  h5: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 24,
    lineHeight: 28,
    letterSpacing: 0,
  },

  // Subtitles (S1 - S2)
  s1: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 26,
    letterSpacing: 0,
  },
  s2: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },

  // Body (B1 - B4)
  b1: {
    fontFamily: baseFontFamily,
    fontWeight: 'normal',
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0,
  },
  b2: {
    fontFamily: baseFontFamily,
    fontWeight: 'normal',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  b3: {
    fontFamily: baseFontFamily,
    fontWeight: 'normal',
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  b4: {
    fontFamily: baseFontFamily,
    fontWeight: 'normal',
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },

  // Captions (C1 - C3)
  c1: {
    fontFamily: baseFontFamily,
    fontWeight: 'normal',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
  c2: {
    fontFamily: baseFontFamily,
    fontWeight: 'normal',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
  c3: {
    fontFamily: baseFontFamily,
    fontWeight: 'normal',
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0,
  },

  // Button Fonts
  buttonGiant: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0,
  },
  buttonLarge: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0,
  },
  buttonMedium: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0,
  },
  buttonSmall: {
    fontFamily: baseFontFamily,
    fontWeight: 'bold',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
});