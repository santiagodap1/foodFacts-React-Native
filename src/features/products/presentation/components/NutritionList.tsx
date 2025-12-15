import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/app/theme/colors';
import { radius, spacing } from '@/app/theme/metrics';
import { Nutriment } from '../../domain/entities/Product';

type Props = {
  nutriments: Nutriment[];
};

export const NutritionList: React.FC<Props> = ({ nutriments }) => {
  if (!nutriments.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No nutrition facts available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {nutriments.map(item => (
        <View key={item.label} style={styles.row}>
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.value}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: {
    color: colors.textPrimary,
    fontSize: 14,
    flex: 1,
  },
  value: {
    color: colors.accent,
    fontWeight: '700',
    fontSize: 14,
  },
  empty: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
