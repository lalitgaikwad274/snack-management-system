import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { exportDataToExcel } from './Utility';

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const DetailsScreen = () => {
  const [data, setData] = useState([]);
  const [month, setMonth] = useState(0);

  const [countTea, setCountTea] = useState(0)
  const [countBreakfast, setCountBreakfast] = useState(0)
  const [isDisabled, setIsDisabled] = useState(false);


  useEffect(() => {
    const fetchData = async () => {
      try {
        let storageData = await AsyncStorage.getItem('data');
        storageData = JSON.parse(storageData) || [];
        const monthData = storageData[month] || [];
        let total = {
          tea: 0,
          breakfast: 0
        }
        monthData.map((item) => {
          console.log()
          total.tea += parseInt(item.tea)
          total.breakfast += parseInt(item.breakfast)
        })
        setCountTea(total.tea)
        setCountBreakfast(total.breakfast)
        if (monthData?.length == 0) {
          console.log("#### isDisabled 12", isDisabled)

          setIsDisabled(true)
        }
        else{
          setIsDisabled(false)
        }
        setData(monthData);
      } catch (error) {
        console.error('Error fetching data from AsyncStorage:', error);
      }
    };

    fetchData();
  }, [month]);
console.log("#### isDisabled", isDisabled)
  return (
    <View style={{ flex: 1, marginBottom: 20, justifyContent: 'space-between' }}>
      <View style={{flex: 1, marginBottom: 20,}}>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={month}
            onValueChange={(index) => setMonth(index - 1)}
            style={styles.picker}
            dropdownIconColor={'black'}
          >
            {
              months.map((item, index) => (
                <Picker.Item key={index + 1} label={item} value={index + 1} />
              ))}
          </Picker>
        </View>

        <View style={styles.summaryHeader}>
          <Text style={styles.summaryText}>Date</Text>
          <Text style={styles.summaryText}>Shift</Text>
          <Text style={styles.summaryText}>Breakfast</Text>
          <Text style={styles.summaryText}>Tea</Text>
        </View>

        {data.length > 0 ? (
          <>
            <FlatList
              data={data}
              keyExtractor={(item, index) => `${index}`}
              renderItem={({ item }) => (
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryText}>{item.date}</Text>
                  <Text style={styles.summaryText}>{item.shift}</Text>
                  <Text style={styles.summaryText}>{item.breakfast}</Text>
                  <Text style={styles.summaryText}>{item.tea}</Text>
                </View>
              )}
            />
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingVertical: 10,
              borderTopWidth: 1,
              borderTopColor: '#E5E7EB',
              alignSelf: 'flex-end',
            }}>
              <Text style={styles.summaryText}>Total</Text>
              <Text style={styles.summaryText}></Text>
              <Text style={styles.summaryText}>{countBreakfast}</Text>
              <Text style={styles.summaryText}>{countTea}</Text>
            </View>
          </>
        ) : (
          <Text style={{ textAlign: 'center', marginVertical: 20 }}>
            No data available for this month.
          </Text>
        )}
      </View>
      <TouchableOpacity
        disabled={isDisabled}
        onPress={() =>
          exportDataToExcel()
        }
        style={{
          backgroundColor: isDisabled ? "#cbc9c9" : "#17C6ED",
          padding: 12,
          marginTop: 10,
          borderRadius: 20,
          marginHorizontal: 10,
          marginVertical: 16,
          alignContent: 'flex-end'
        }}
      >
        <Text style={{ fontFamily: 'Inter_Medium', fontSize: 16, textAlign: 'center', color: '#F6F8F9' }}>EXPORT</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  sectionHeader: {
    fontSize: 16,
    fontFamily: 'Inter_Bold',
    marginVertical: 10,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  summaryText: {
    fontSize: 14,
    width: '25%',
    textAlign: 'center',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    backgroundColor: '#EBEDED',
    margin: 20,
  },
  picker: {
    height: 50,
    paddingLeft: 30,
    color: 'black'
  },
});
