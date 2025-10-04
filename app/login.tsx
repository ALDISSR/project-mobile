// app/login.tsx import React from 'react'; import { View, Text, TextInput, TouchableOpacity, StyleSheet, } from 'react-native'; import { useRouter } from 'expo-router'; import Background from '../components/Background'; // 👈 Import komponen Background const LoginScreen = () => { const router = useRouter(); return ( <Background> {/* 👈 Bungkus semua konten dengan Background */} {/* User Icon */} <View style={styles.iconContainer}> <Text style={styles.userIcon}>👤</Text> </View> {/* Title */} <Text style={styles.title}>Login</Text> {/* Username Input */} <Text style={styles.label}>Username</Text> <TextInput style={styles.input} placeholder="" placeholderTextColor="#999" autoCapitalize="none" /> {/* Password Input */} <Text style={styles.label}>password</Text> <TextInput style={styles.input} placeholder="" placeholderTextColor="#999" secureTextEntry={true} autoCapitalize="none" /> {/* Login Button */} <TouchableOpacity style={styles.button}> <Text style={styles.buttonText}>LOGIN</Text> </TouchableOpacity> {/* Create Account Button */} <TouchableOpacity style={styles.createAccountButton} onPress={() => router.push('/sign-up')} > <Text style={styles.createAccountButtonText}>Create account</Text> </TouchableOpacity> </Background> ); }; const styles = StyleSheet.create({ iconContainer: { marginBottom: 20, }, userIcon: { fontSize: 80, color: '#000', }, title: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 30, }, label: { alignSelf: 'flex-start', fontSize: 16, fontWeight: 'bold', color: '#000', marginBottom: 5, }, input: { width: '100%', height: 40, backgroundColor: '#FFF', borderRadius: 5, paddingHorizontal: 10, marginBottom: 20, fontSize: 16, }, button: { width: '100%', height: 40, backgroundColor: '#FFF', borderRadius: 5, justifyContent: 'center', alignItems: 'center', marginBottom: 15, }, buttonText: { fontSize: 18, fontWeight: 'bold', color: '#000', }, createAccountButton: { width: '100%', height: 40, backgroundColor: '#FFF', borderRadius: 5, justifyContent: 'center', alignItems: 'center', }, createAccountButtonText: { fontSize: 18, fontWeight: 'bold', color: '#000', }, }); export default LoginScreen;// app/login.tsx
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import Background from '../components/Background'; // 👈 Import komponen Background

const LoginScreen = () => {
  const router = useRouter();

  return (
    <Background> {/* 👈 Bungkus semua konten dengan Background */}
      {/* User Icon */}
      <View style={styles.iconContainer}>
        <Text style={styles.userIcon}>👤</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Login</Text>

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

      {/* Login Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>

      {/* Create Account Button */}
      <TouchableOpacity
        style={styles.createAccountButton}
        onPress={() => router.push('/sign-up')}
      >
        <Text style={styles.createAccountButtonText}>Create account</Text>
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
  button: {
    width: '100%',
    height: 40,
    backgroundColor: '#FFF',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  createAccountButton: {
    width: '100%',
    height: 40,
    backgroundColor: '#FFF',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createAccountButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default LoginScreen;