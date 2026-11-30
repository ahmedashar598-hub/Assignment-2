
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  StatusBar,
} from 'react-native';

// Reusable Input Component
function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
}) {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

// Reusable Button Component
function CustomButton({ title, onPress }) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const [screen, setScreen] = useState('signup');

  // Signup states
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Users array
  const [users, setUsers] = useState([]);

  // Register Function
  const handleRegister = () => {
    if (
      fullName.trim() === '' ||
      signupEmail.trim() === '' ||
      signupPassword === ''
    ) {
      Alert.alert(
        'Error',
        'Please fill all required fields'
      );
      return;
    }

    // Check duplicate email
    const emailExists = users.some(
      user =>
        user.email === signupEmail.trim().toLowerCase()
    );

    if (emailExists) {
      Alert.alert('Error', 'Email already registered');
      return;
    }

    const newUser = {
      fullName: fullName,
      email: signupEmail.trim().toLowerCase(),
      password: signupPassword,
      dob: dob,
      phone: phone,
    };

    // Store user in array
    setUsers([...users, newUser]);

    Alert.alert(
      'Success',
      'Registration successful! Please login.'
    );

    // Automatically switch to Login
    setLoginEmail(signupEmail.trim().toLowerCase());
    setLoginPassword('');
    setScreen('login');

    // Clear signup fields
    setFullName('');
    setSignupEmail('');
    setDob('');
    setPhone('');
    setSignupPassword('');
  };

  // Login Function
  const handleLogin = () => {
    const foundUser = users.find(
      user =>
        user.email === loginEmail.trim().toLowerCase() &&
        user.password === loginPassword
    );

    if (foundUser) {
      Alert.alert(
        'Success',
        'User login successfully'
      );
    } else {
      Alert.alert(
        'Error',
        'User not found'
      );
    }
  };

  return (
    <View style={styles.main}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >

        {screen === 'signup' ? (

          // SIGN UP SCREEN
          <View style={styles.card}>

            <Text style={styles.heading}>
              Sign up
            </Text>

            <Text style={styles.subtitle}>
              Create an account to continue
            </Text>

            <InputField
              label="Full Name"
              placeholder="Enter your full name"
              value={fullName}
              onChangeText={setFullName}
            />

            <InputField
              label="Email"
              placeholder="Enter your email"
              value={signupEmail}
              onChangeText={setSignupEmail}
            />

            <InputField
              label="Date of Birth"
              placeholder="DD/MM/YYYY"
              value={dob}
              onChangeText={setDob}
            />

            <InputField
              label="Phone Number"
              placeholder="Enter phone number"
              value={phone}
              onChangeText={setPhone}
            />

            <InputField
              label="Set Password"
              placeholder="Enter password"
              value={signupPassword}
              onChangeText={setSignupPassword}
              secureTextEntry={true}
            />

            <CustomButton
              title="Register"
              onPress={handleRegister}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Already have an account?{' '}
              </Text>

              <TouchableOpacity
                onPress={() => setScreen('login')}
              >
                <Text style={styles.link}>
                  Login
                </Text>
              </TouchableOpacity>
            </View>

          </View>

        ) : (

          // LOGIN SCREEN
          <View style={styles.card}>

            <Text style={styles.logo}>
              🔵 LoginApp
            </Text>

            <Text style={styles.heading}>
              Sign in to your Account
            </Text>

            <Text style={styles.subtitle}>
              Enter your email and password to login
            </Text>

            <InputField
              label="Email"
              placeholder="Enter your email"
              value={loginEmail}
              onChangeText={setLoginEmail}
            />

            <InputField
              label="Password"
              placeholder="Enter your password"
              value={loginPassword}
              onChangeText={setLoginPassword}
              secureTextEntry={true}
            />

            <TouchableOpacity style={styles.forgot}>
              <Text style={styles.link}>
                Forgot Password?
              </Text>
            </TouchableOpacity>

            <CustomButton
              title="Log in"
              onPress={handleLogin}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Don't have an account?{' '}
              </Text>

              <TouchableOpacity
                onPress={() => {
                  setScreen('signup');
                }}
              >
                <Text style={styles.link}>
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>

          </View>

        )}

      </ScrollView>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({

  main: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 22,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    elevation: 4,
  },

  logo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 25,
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 25,
  },

  inputContainer: {
    marginBottom: 17,
  },

  label: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
    marginBottom: 8,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E1E5EC',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },

  button: {
    height: 53,
    backgroundColor: '#3169E8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    flexWrap: 'wrap',
  },

  footerText: {
    color: '#777777',
    fontSize: 13,
  },

  link: {
    color: '#3169E8',
    fontSize: 13,
    fontWeight: '600',
  },

  forgot: {
    alignSelf: 'flex-end',
    marginBottom: 10,
  },

});
