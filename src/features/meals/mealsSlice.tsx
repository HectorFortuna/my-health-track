import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Meal = {
  id: string;
  name: string;
  calories: number;
  timestamp: string;
  
};

interface MealsState {
  meals: Meal[];
}

const initialState: MealsState = {
  meals: [],
};

export const mealsSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {
    addMeal(state, action: PayloadAction<Meal>) {
      state.meals.push(action.payload);
    },
    removeMeal(state, action: PayloadAction<string>) {
      state.meals = state.meals.filter((m) => m.id !== action.payload);
    },
    setMeals(state, action: PayloadAction<Meal[]>) {
      state.meals = action.payload;
    },
  },
});

export const { addMeal, removeMeal, setMeals } = mealsSlice.actions;
