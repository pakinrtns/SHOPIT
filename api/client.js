import { Alert, Platform } from 'react-native';
import Constants from 'expo-constants';

const isAndroidEmulator = () => {
  if (Platform.OS !== 'android') return false;

  const { Model = '', Brand = '', Manufacturer = '', Fingerprint = '' } = Platform.constants;
  return /sdk_gphone|emulator|generic|goldfish|ranchu|vbox86|test-keys/i.test(
    `${Model} ${Brand} ${Manufacturer} ${Fingerprint}`
  );
};

const getHostUri = () => {
  if (Constants.expoConfig?.hostUri) {
    return Constants.expoConfig.hostUri.split(':')[0];
  }
  if (Constants.manifest?.debuggerHost) {
    return Constants.manifest.debuggerHost.split(':')[0];
  }
  Alert.alert(
    "หา IP ไม่เจอ!",
    "ไม่สามารถหา IP Address ของคอมพิวเตอร์โดยอัตโนมัติได้ กรุณาตรวจสอบการเชื่อมต่อ"
  );
  return 'localhost';
};

const hostUri = isAndroidEmulator() ? '10.0.2.2' : getHostUri();
const API_URL = `http://${hostUri}:3000`;
console.log(`Connecting to API server at: ${API_URL}`);

const handleFetch = async (url, options) => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`HTTP error! status: ${response.status}, body: ${errorBody}`);
      throw new Error('Network response was not ok');
    }
    // DELETE method might not return a body, so handle it
    if (options?.method === 'DELETE' || response.status === 204) {
        return; 
    }
    return await response.json();
  } catch (error) {
    console.error(`Fetch Error (${url}):`, error);
    Alert.alert(
      'เกิดข้อผิดพลาด', 
      `ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ที่ ${API_URL}\n\nกรุณาตรวจสอบ:\n1. คอมพิวเตอร์และมือถืออยู่ใน Wi-Fi เดียวกัน\n2. JSON Server กำลังทำงานอยู่`
      );
    throw error;
  }
};

const api = {
  get: (endpoint) => handleFetch(`${API_URL}${endpoint}`),
  post: (endpoint, data) => handleFetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  put: (endpoint, data) => handleFetch(`${API_URL}${endpoint}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  // **[จุดที่เพิ่ม]** เพิ่ม PATCH สำหรับอัปเดตข้อมูลบางส่วน
  patch: (endpoint, data) => handleFetch(`${API_URL}${endpoint}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  delete: (endpoint) => handleFetch(`${API_URL}${endpoint}`, {
    method: 'DELETE',
  }),
};

export default api;
