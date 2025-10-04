// components/Background.tsx
import React, { ReactNode } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';

interface BackgroundProps {
  children: ReactNode;
}

const Background = ({ children }: BackgroundProps) => {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;

  // Hitung jumlah baris dan kolom berdasarkan ukuran layar
  const dotsPerRow = Math.ceil(windowWidth / 30); // Jarak horizontal 30px
  const dotsPerColumn = Math.ceil(windowHeight / 30); // Jarak vertikal 30px

  return (
    <View style={styles.container}>
      {/* Pola Titik-Titik Putih (Grid) */}
      <View style={styles.patternContainer}>
        {Array.from({ length: dotsPerColumn }, (_, row) => (
          <View key={`row-${row}`} style={styles.row}>
            {Array.from({ length: dotsPerRow }, (_, col) => (
              <View key={`dot-${row}-${col}`} style={styles.dot} />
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
    backgroundColor: '#6633FF', // Ungu sesuai desain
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
    width: 4,
    height: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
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