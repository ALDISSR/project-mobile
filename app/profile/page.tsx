// app/profile/page.tsx
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Background from '../../components/Background'; // 👈 Gunakan komponen background kita

const ProfileScreen = () => {
  return (
    <Background>
      {/* User Icon */}
      <View style={styles.iconContainer}>
        <Text style={styles.userIcon}>👤</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Profile</Text>

      {/* Username Input */}
      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        placeholder=""
        placeholderTextColor="#999"
        autoCapitalize="none"
      />

      {/* Password Input */}
      <Text style={styles.label}>password</Text>
      <TextInput
        style={styles.input}
        placeholder=""
        placeholderTextColor="#999"
        secureTextEntry={true}
        autoCapitalize="none"
      />

      {/* Email Input */}
      <Text style={styles.label}>email</Text>
      <TextInput
        style={styles.input}
        placeholder=""
        placeholderTextColor="#999"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* Phone Number Input */}
      <Text style={styles.label}>no telepon</Text>
      <TextInput
        style={styles.input}
        placeholder=""
        placeholderTextColor="#999"
        keyboardType="phone-pad"
        autoCapitalize="none"
      />

      {/* Edit Profile Button */}
      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </TouchableOpacity>
    </Background>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    marginBottom: 20,
  },
  userIcon: {
    fontSize: 80,
    color: '#000',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 30,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  input: {
    width: '100%',
    height: 40,
    backgroundColor: '#FFF',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  editButton: {
    width: '100%',
    height: 40,
    backgroundColor: '#FFF',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default ProfileScreen;