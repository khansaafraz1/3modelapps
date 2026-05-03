import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { GlobalStyles } from '../styles/GlobalStyles';

export default function HomeScreen() {
  // ========== MODAL 1: Simple Alert ==========
  const [modal1Visible, setModal1Visible] = useState(false);

  // ========== MODAL 2: Confirmation Box ==========
  const [modal2Visible, setModal2Visible] = useState(false);

  // ========== MODAL 3: User Info Form ==========
  const [modal3Visible, setModal3Visible] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userAge, setUserAge] = useState('');
  const [savedUser, setSavedUser] = useState(null);

  const handleConfirm = () => {
    setModal2Visible(false);
    Alert.alert('Confirmed', 'You clicked YES!');
  };

  const handleSaveUser = () => {
    if (!userName || !userEmail || !userAge) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    setSavedUser({ name: userName, email: userEmail, age: userAge });
    setModal3Visible(false);
    setUserName('');
    setUserEmail('');
    setUserAge('');
    Alert.alert('Success', 'User information saved!');
  };

  return (
    <ScrollView
      style={GlobalStyles.container}
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={GlobalStyles.title}>3 Modals Demo</Text>

      {/* BUTTON 1 */}
      <TouchableOpacity
        style={GlobalStyles.button}
        onPress={() => setModal1Visible(true)}
      >
        <Text style={GlobalStyles.buttonText}>1️⃣ Simple Alert Modal</Text>
      </TouchableOpacity>

      {/* BUTTON 2 */}
      <TouchableOpacity
        style={GlobalStyles.button}
        onPress={() => setModal2Visible(true)}
      >
        <Text style={GlobalStyles.buttonText}>2️⃣ Confirmation Modal</Text>
      </TouchableOpacity>

      {/* BUTTON 3 */}
      <TouchableOpacity
        style={GlobalStyles.button}
        onPress={() => setModal3Visible(true)}
      >
        <Text style={GlobalStyles.buttonText}>3️⃣ User Info Form Modal</Text>
      </TouchableOpacity>

      {/* SAVED USER DISPLAY */}
      {savedUser && (
        <View
          style={{
            marginTop: 30,
            padding: 15,
            backgroundColor: '#e0e0e0',
            borderRadius: 10,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
            ✅ Saved User:
          </Text>
          <Text>👤 Name: {savedUser.name}</Text>
          <Text>📧 Email: {savedUser.email}</Text>
          <Text>🎂 Age: {savedUser.age}</Text>
        </View>
      )}

      {/* MODAL 1: SIMPLE ALERT */}
      <Modal
        visible={modal1Visible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModal1Visible(false)}
      >
        <View style={GlobalStyles.modalOverlay}>
          <View style={GlobalStyles.modalContent}>
            <Text style={GlobalStyles.modalTitle}>📢 Alert!</Text>
            <Text style={GlobalStyles.modalText}>
              This is a simple alert modal. You can show any message here.
            </Text>
            <TouchableOpacity
              style={GlobalStyles.button}
              onPress={() => setModal1Visible(false)}
            >
              <Text style={GlobalStyles.buttonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* MODAL 2: CONFIRMATION BOX */}
      <Modal
        visible={modal2Visible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModal2Visible(false)}
      >
        <View style={GlobalStyles.modalOverlay}>
          <View style={GlobalStyles.modalContent}>
            <Text style={GlobalStyles.modalTitle}>⚠️ Confirm Action</Text>
            <Text style={GlobalStyles.modalText}>
              Are you sure you want to proceed?
            </Text>
            <View style={GlobalStyles.rowButtons}>
              <TouchableOpacity
                style={[GlobalStyles.halfButton, { backgroundColor: '#ccc' }]}
                onPress={() => setModal2Visible(false)}
              >
                <Text style={{ color: '#333', fontWeight: 'bold' }}>CANCEL</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[GlobalStyles.halfButton, { backgroundColor: '#007AFF' }]}
                onPress={handleConfirm}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>YES</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL 3: USER INFO FORM */}
      <Modal
        visible={modal3Visible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModal3Visible(false)}
      >
        <View style={GlobalStyles.modalOverlay}>
          <View style={GlobalStyles.modalContent}>
            <Text style={GlobalStyles.modalTitle}>📝 Enter User Info</Text>

            <TextInput
              style={GlobalStyles.input}
              placeholder="Full Name"
              value={userName}
              onChangeText={setUserName}
            />

            <TextInput
              style={GlobalStyles.input}
              placeholder="Email Address"
              value={userEmail}
              onChangeText={setUserEmail}
              keyboardType="email-address"
            />

            <TextInput
              style={GlobalStyles.input}
              placeholder="Age"
              value={userAge}
              onChangeText={setUserAge}
              keyboardType="numeric"
            />

            <View style={GlobalStyles.rowButtons}>
              <TouchableOpacity
                style={[GlobalStyles.halfButton, { backgroundColor: '#ccc' }]}
                onPress={() => {
                  setModal3Visible(false);
                  setUserName('');
                  setUserEmail('');
                  setUserAge('');
                }}
              >
                <Text style={{ color: '#333', fontWeight: 'bold' }}>CANCEL</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[GlobalStyles.halfButton, { backgroundColor: '#34C759' }]}
                onPress={handleSaveUser}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>SAVE</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}