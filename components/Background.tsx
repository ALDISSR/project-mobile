// components/Background.tsx
import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';

// Definisikan props dengan tipe children
interface BackgroundProps {
  children: ReactNode;
}

const Background = ({ children }: BackgroundProps) => {
  return (
    <View style={styles.container}>
      {/* Pola Titik-Titik Putih */}
      <View style={styles.patternContainer}>
        {Array.from({ length: 25 }, (_, i) => (
          <View key={`row-${i}`} style={styles.row}>
            {Array.from({ length: 40 }, (_, j) => (
              <View key={`dot-${i}-${j}`} style={styles.dot} />
            ))}
          </View>
        ))}
      </View>

      {/* Konten Anak */}
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6633FF',
  },
  patternContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  dot: {
    width: 2,
    height: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
    marginHorizontal: 5,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
});

export default Background;