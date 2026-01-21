import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [modal, setModal]=useState(false)

  return (
    <View style={styles.container}>
      <Modal 
      visible={modal}
      >
        <View style={styles.modalStyle}>
        <Text style={styles.modalText}>This is modal</Text>
        <Pressable
        onPress={() =>setModal(!modal)}
        >
        <Text style={styles.button}>Close</Text>
        </Pressable>
        </View>
      </Modal>


      <Pressable
      onPress={() => setModal(!modal)}
      >
      <Text>Press to open modal</Text>
      </Pressable>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  modalStyle: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:''

  },
  button: {
    padding: 5,
    marginTop: 10,
    backgroundColor:'#adadadff',
    borderRadius: 10,
  },
  modalText: {
    fontSize: 30
  }
});
