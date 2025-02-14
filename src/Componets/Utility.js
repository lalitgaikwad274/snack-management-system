import XLSX from 'xlsx';
import RNFS from 'react-native-fs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export const exportDataToExcel = async() => {
    try {
        const date = new Date()
        const month = date.getMonth();
        // Step 1: Convert JSON to a worksheet
        let storageData = await AsyncStorage.getItem('data');
        storageData = JSON.parse(storageData) || [];
        storageData = storageData[month]?.length > 0 ? storageData[month] : []
        console.log("#### storageData", storageData)
        const worksheet = XLSX.utils.json_to_sheet(storageData);
    
        // Step 2: Create a workbook and append the worksheet
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    
        // Step 3: Write workbook to a binary string
        
        const binaryString = XLSX.write(workbook, { type: 'base64', bookType: 'xlsx' });
    
        // Step 4: Save the binary string to a file
        const path = `${RNFS.DownloadDirectoryPath}/exported_data.xlsx`;
        await RNFS.writeFile(path, binaryString, 'base64');
        Alert.alert('Success', `File saved to ${path}`);
      } catch (error) {
        Alert.alert('Error', 'An error occurred while exporting the file.');
        console.error('Export error:', error);
      }
  };
