import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { ProductSearchScreen } from '@/features/products/presentation/screens/ProductSearchScreen';
import { ProductDetailScreen } from '@/features/products/presentation/screens/ProductDetailScreen';
import { ProductCompareScreen } from '@/features/products/presentation/screens/ProductCompareScreen';
import { colors } from '../theme/colors';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: { fontWeight: '600' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="ProductSearch"
        component={ProductSearchScreen}
        options={{ title: 'Open Food Facts' }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={({ route }) => ({ title: route.params.name })}
      />
      <Stack.Screen
        name="ProductCompare"
        component={ProductCompareScreen}
        options={{ title: 'Compare products' }}
      />
    </Stack.Navigator>
  );
};
