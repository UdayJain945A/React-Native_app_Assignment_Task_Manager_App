import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = '@taskmanager_tasks';
const THEME_KEY = '@taskmanager_theme';

export const saveTasks = async (tasks) => {
  try {
    const jsonValue = JSON.stringify(tasks);
    await AsyncStorage.setItem(TASKS_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

export const loadTasks = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(TASKS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error loading tasks:', error);
    return null;
  }
};

export const saveThemePreference = async (isDark) => {
  try {
    await AsyncStorage.setItem(THEME_KEY, JSON.stringify(isDark));
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

export const loadThemePreference = async () => {
  try {
    const value = await AsyncStorage.getItem(THEME_KEY);
    return value != null ? JSON.parse(value) : null;
  } catch (error) {
    console.error('Error loading theme:', error);
    return null;
  }
};
