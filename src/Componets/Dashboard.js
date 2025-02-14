

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';

const Dashboard = (props) => {
  const [shift, setShift] = useState('');
  const [breakfast, setBreakfast] = useState('');
  const [tea, setTea] = useState('');

  const addData = async () => {

    const date = new Date()
    const currentDate = date.toLocaleDateString('en-GB')
    let storageData = await AsyncStorage.getItem('data');
    storageData =  JSON.parse(storageData)
    storageData = storageData?.length > 0 ? storageData : []
    console.log("#### storageData", storageData)

    console.log("### shift")
    // Get the month (0-11)
    const month = date.getMonth();
    if (tea && breakfast && shift) {
      let data = []
      let item = {
        tea: tea,
        breakfast: breakfast,
        shift: shift,
        date: currentDate
      }
      if (storageData && storageData[month]?.length > 0) {
        storageData[month].push(item)
        data = storageData
      }
      else {
        data[month] = [];
        data[month].push(item)
      }

      await AsyncStorage.setItem('data', JSON.stringify(data))
      setShift('')
      setBreakfast(0)
      setTea(0)
    }
    else{
      Toast.show({
        type: 'error', // Type can be 'success', 'error', or 'info'
        text2: 'Please ensure you have filled in tea, breakfast and shift.',
        text1Style: {fontSize: 30}
      });
    }
    
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Company Meal Management</Text>

      <Text style={styles.label}>Shift Selection</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={shift}
          onValueChange={(itemValue) => setShift(itemValue)}
          style={styles.picker}
          dropdownIconColor={'black'}
        >
          <Picker.Item label="Select Shift" value="" />
          <Picker.Item label="Morning Shift" value="morning" />
          <Picker.Item label="Afternoon Shift" value="afternoon" />
          <Picker.Item label="Night Shift" value="night" />
        </Picker>
      </View>

      <Text style={styles.label}>Breakfast</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter quantity"
        keyboardType="numeric"
        placeholderTextColor="black"
        value={breakfast}
        onChangeText={(text) => setBreakfast(text)}
      />

      <Text style={styles.label}>Tea</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter quantity"
        keyboardType="numeric"
        placeholderTextColor="black"
        value={tea}
        onChangeText={(text) => setTea(text)}
      />
      <TouchableOpacity
        onPress={addData}
        style={{
          backgroundColor: "#17C6ED",
          padding: 12,
          marginTop: 10,
          borderRadius: 6
        }}
      >
        <Text style={{ fontFamily: 'Inter_Medium', fontSize: 16, textAlign: 'center', color: '#F6F8F9' }}>Add Data</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          props.navigation.navigate("Details")
        }
        style={{
          backgroundColor: "#17C6ED",
          padding: 12,
          marginTop: 10,
          borderRadius: 6
        }}
      >
        <Text style={{ fontFamily: 'Inter_Medium', fontSize: 16, textAlign: 'center', color: '#F6F8F9' }}>Details</Text>
      </TouchableOpacity>


    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F6F8F9',
  },
  header: {
    fontFamily: 'Inter_Bold',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  navItem: {
    fontSize: 16,
  },

  label: {
    fontFamily: 'Inter_Reguler',
    fontSize: 14,
    marginVertical: 5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#EBEDED',
  },
  picker: {
    height: 50,
    color:'black',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#EBEDED',
    marginBottom: 10,
  },

  invoiceHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default Dashboard;
