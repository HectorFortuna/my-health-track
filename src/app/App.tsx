import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { AppNavigator } from './navigation';
import { Provider } from 'react-redux';
import { store, useAppDispatch } from '../store';
import { loadMeals } from '../shared/storage/mealsStorage';
import { setMeals } from '../features/meals/mealsSlice';

function AppWithStore() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    loadMeals().then((meals) => {
      dispatch(setMeals(meals));
    });
  }, []);

  return (
    <PaperProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppWithStore />
    </Provider>
  );
}
