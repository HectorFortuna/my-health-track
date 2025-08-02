import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, Button, Image } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../store';
import { addMeal } from './mealsSlice';
import { searchFood, FoodItem } from '../../services/nutritionix/searchFoods';
import uuid from 'react-native-uuid';

export function MealsScreen() {
  const dispatch = useAppDispatch();
  const meals = useAppSelector((state) => state.meals.meals);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(false);

  const id = uuid.v4();

  async function handleSearch() {
    setLoading(true);
    try {
      const foods = await searchFood(query);
      setResults(foods);
    } catch (err) {
      console.error('Erro na busca:', err);
    } finally {
      setLoading(false);
    }
  }

  function handleAdd(food: FoodItem) {
    dispatch(addMeal({
      id: id,
      name: food.food_name,
      calories: food.nf_calories,
      timestamp: new Date().toISOString(),
    }));
    setQuery('');
    setResults([]);
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 8 }}>Buscar alimento:</Text>
      <TextInput
        placeholder="Ex: 1 banana, 2 ovos"
        value={query}
        onChangeText={setQuery}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10 }}
      />
      <Button title="Buscar" onPress={handleSearch} disabled={loading || !query} />

      {results.length > 0 && (
        <FlatList
          data={results}
          keyExtractor={(item) => item.food_name + item.nf_calories}
          renderItem={({ item }) => (
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10 }}>
              <Image source={{ uri: item.photo.thumb }} style={{ width: 40, height: 40, marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text>{item.food_name}</Text>
                <Text style={{ color: '#777' }}>{item.nf_calories.toFixed(0)} kcal</Text>
              </View>
              <Button title="+" onPress={() => handleAdd(item)} />
            </View>
          )}
          style={{ marginTop: 10 }}
        />
      )}

      <Text style={{ marginTop: 20, fontWeight: 'bold', fontSize: 16 }}>Refeições registradas:</Text>
      <FlatList
        data={meals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ paddingVertical: 8 }}>
            <Text>{item.name} - {item.calories} cal</Text>
            <Text style={{ color: '#999' }}>{new Date(item.timestamp).toLocaleString()}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ marginTop: 20 }}>Nenhuma refeição ainda.</Text>}
      />
    </View>
  );
}
