import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  // State untuk menyimpan input user
  const [step, setStep] = useState(1); // 1: Daftar, 2: Login, 3: Lupa Password
  
  // Render Halaman 1: Registrasi (Nama, Email, Sandi, Alamat)
  if (step === 1) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Buat Akun Baru</Text>
        <TextInput style={styles.input} placeholder="Nama Lengkap" />
        <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" />
        <TextInput style={styles.input} placeholder="Kata Sandi" secureTextEntry />
        <TextInput style={styles.input} placeholder="Alamat Lengkap" multiline />
        <TouchableOpacity style={styles.button} onPress={() => setStep(2)}>
          <Text style={styles.buttonText}>DAFTAR SEKARANG</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setStep(2)}>
          <Text style={styles.linkText}>Sudah punya akun? Login di sini</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // Render Halaman 2: Login (Email & Password)
  if (step === 2) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Silahkan Login</Text>
        <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry />
        <TouchableOpacity style={styles.button} onPress={() => alert('Login Berhasil!')}>
          <Text style={styles.buttonText}>MASUK</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setStep(3)}>
          <Text style={styles.linkText}>Lupa Password?</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setStep(1)}>
          <Text style={styles.linkText}>Belum punya akun? Daftar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Render Halaman 3: Forgot Password
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <Text style={{textAlign: 'center', marginBottom: 20}}>Masukkan email Anda untuk menerima link reset.</Text>
      <TextInput style={styles.input} placeholder="Email Anda" keyboardType="email-address" />
      <TouchableOpacity style={styles.button} onPress={() => { alert('Link terkirim!'); setStep(2); }}>
        <Text style={styles.buttonText}>KIRIM LINK</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setStep(2)}>
        <Text style={styles.linkText}>Kembali ke Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#4A90E2',
    width: '100%',
    height: 55,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    elevation: 3, // Shadow untuk Android
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  linkText: {
    marginTop: 20,
    color: '#4A90E2',
    fontWeight: '600',
  },
});