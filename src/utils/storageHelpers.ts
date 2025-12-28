import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Clear all app data and reset to initial state
 * Use this to test onboarding flow from scratch
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    console.log('✅ All data cleared! App will reset to onboarding.');
    return true;
  } catch (error) {
    console.error('❌ Error clearing data:', error);
    return false;
  }
};

/**
 * Clear only user data (keeps other settings)
 */
export const clearUserData = async () => {
  try {
    await AsyncStorage.removeItem('reflexa-storage');
    console.log('✅ User data cleared!');
    return true;
  } catch (error) {
    console.error('❌ Error clearing user data:', error);
    return false;
  }
};

/**
 * View current stored data (for debugging)
 */
export const viewStoredData = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const data = await AsyncStorage.multiGet(keys);
    console.log('📦 Stored Data:', data);
    return data;
  } catch (error) {
    console.error('❌ Error viewing data:', error);
    return null;
  }
};
