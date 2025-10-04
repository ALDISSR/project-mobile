// app/home/page.tsx
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router'; // 👈 Import useRouter
import Background from '../../components/Background';

const HomeScreen = () => {
  const router = useRouter(); // 👈 Inisialisasi router

  return (
    <Background>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari barang anda di sini"
          placeholderTextColor="#999"
        />
      </View>

      {/* Product List */}
      <ScrollView contentContainerStyle={styles.productsContainer}>
        {/* Product Card 1 - iPhone */}
        <View style={styles.productCard}>
          <Text style={styles.productTitle}>Iphone 16 Pro Max</Text>
          <Text style={styles.productDesc}>
            Terbaru, cocok buat main game, dan cinematic foto dan video.
          </Text>
          <View style={styles.productFooter}>
            <Text style={styles.price}>Rp 125.000 /hari</Text>
            <Image
              source={{ uri: 'https://via.placeholder.com/80x80/333333/FFFFFF?text=iPhone' }}
              style={styles.productImage}
            />
          </View>
        </View>

        {/* Product Card 2 - Asus Laptop */}
        <View style={styles.productCard}>
          <Text style={styles.productTitle}>Asus Vivobook Go 14</Text>
          <Text style={styles.productDesc}>
            1. Portabilitas dan Desain Tahan Banting{'\n'}
            2. Performa Andal dan Fleksibel
          </Text>
          <View style={styles.productFooter}>
            <Text style={styles.price}>Rp 350.000 /hari</Text>
            <Image
              source={{ uri: 'https://via.placeholder.com/80x80/444444/FFFFFF?text=Laptop' }}
              style={styles.productImage}
            />
          </View>
        </View>

        {/* Product Card 3 - Nikon Camera */}
        <View style={styles.productCard}>
          <Text style={styles.productTitle}>Nikon Z6 III</Text>
          <Text style={styles.productDesc}>
            1. Prosesor EXPEED 7 Super Cepat{'\n'}
            2. Autofokus Pintar
          </Text>
          <View style={styles.productFooter}>
            <Text style={styles.price}>Rp 500.000 /hari</Text>
            <Image
              source={{ uri: 'https://via.placeholder.com/80x80/555555/FFFFFF?text=Camera' }}
              style={styles.productImage}
            />
          </View>
        </View>
      </ScrollView>

      {/* Category Buttons */}
      <View style={styles.categoryContainer}>
        <TouchableOpacity style={[styles.categoryButton, styles.handphoneBtn]}>
          <Text style={styles.categoryText}>Handphone</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.categoryButton, styles.laptopBtn]}>
          <Text style={styles.categoryText}>Laptop</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.categoryButton, styles.cameraBtn]}>
          <Text style={styles.categoryText}>Camera</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.navLabel}>Keranjang</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/profile/page')} // 👈 Navigasi ke Profile
        >
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </Background>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 14,
  },
  productsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  productCard: {
    backgroundColor: '#4A2FDB',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  productDesc: {
    fontSize: 14,
    color: '#EEE',
    marginBottom: 10,
    lineHeight: 20,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#FFF',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFF',
  },
  handphoneBtn: {
    backgroundColor: '#3B82F6',
  },
  laptopBtn: {
    backgroundColor: '#10B981',
  },
  cameraBtn: {
    backgroundColor: '#F59E0B',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#DDD',
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  navLabel: {
    fontSize: 12,
    color: '#000',
  },
});

export default HomeScreen;