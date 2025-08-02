import React from 'react';
import { View, ScrollView } from 'react-native';
import { Dashboard } from '../';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Dashboard />
      {/* Outros componentes do dashboard */}
    </ScrollView>
  );
}
