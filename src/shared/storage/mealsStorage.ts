import AsyncStorage from '@react-native-async-storage/async-storage';
import { Meal } from '../../features/meals/mealsSlice';

const STORAGE_KEY = 'MYHEALTHTRACK::MEALS';

export async function saveMeals(meals: Meal[]) {
  const json = JSON.stringify(meals);
  await AsyncStorage.setItem(STORAGE_KEY, json);
}

export async function loadMeals(): Promise<Meal[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}
