import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/app/navigation/types';
import { colors } from '@/app/theme/colors';
import { radius, spacing } from '@/app/theme/metrics';
import { typography } from '@/shared/styles/typography';
import { NutritionList } from '../components/NutritionList';
import { useProductDetails } from '../hooks/useProductDetails';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductCompare'>;

const Column: React.FC<{
  title: string;
  isLoading: boolean;
  error?: unknown;
  sections: React.ReactNode;
}> = ({ title, isLoading, error, sections }) => {
  if (isLoading) {
    return (
      <View style={styles.column}>
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.loadingText}>Loading {title}...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.column}>
        <Text style={styles.errorTitle}>Unavailable</Text>
        <Text style={styles.errorText}>
          Could not load {title}. Please retry from search.
        </Text>
      </View>
    );
  }

  return <View style={styles.column}>{sections}</View>;
};

export const ProductCompareScreen: React.FC<Props> = ({ route }) => {
  const [firstCode, secondCode] = route.params.codes;
  const firstName = route.params.names?.[0];
  const secondName = route.params.names?.[1];

  const first = useProductDetails(firstCode);
  const second = useProductDetails(secondCode);

  const sharedNutrients = useMemo(() => {
    if (!first.data || !second.data) {
      return [];
    }

    const labels = new Set([
      ...first.data.nutriments.map(n => n.label),
      ...second.data.nutriments.map(n => n.label),
    ]);

    return Array.from(labels);
  }, [first.data, second.data]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={typography.title}>Nutrition comparison</Text>
      <Text style={styles.subtitle}>
        Contrast nutrition facts side by side to make an informed choice.
      </Text>

      <View style={styles.columns}>
        <Column
          title="Product A"
          isLoading={first.isLoading}
          error={first.error}
          sections={
            first.data && (
              <>
                <View style={styles.header}>
                  <Text style={styles.productName}>
                    {first.data.name || firstName || 'Product A'}
                  </Text>
                  <Text style={styles.productMeta}>
                    {first.data.brand}
                    {first.data.quantity ? ` - ${first.data.quantity}` : ''}
                  </Text>
                  <View style={styles.tagRow}>
                    {first.data.diet.isVegan && (
                      <View
                        style={[styles.badge, { backgroundColor: colors.accent }]}
                      >
                        <Text style={styles.badgeText}>Vegan</Text>
                      </View>
                    )}
                    {!first.data.diet.isVegan && first.data.diet.isVegetarian && (
                      <View
                        style={[
                          styles.badge,
                          { backgroundColor: colors.primaryMuted },
                        ]}
                      >
                        <Text style={styles.badgeText}>Vegetarian</Text>
                      </View>
                    )}
                    {first.data.nutriScore && (
                      <View style={[styles.badge, styles.nutriBadge]}>
                        <Text style={styles.badgeText}>
                          Nutri-Score {first.data.nutriScore}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
                <NutritionList nutriments={first.data.nutriments} />
              </>
            )
          }
        />

        <View style={styles.divider}>
          <Text style={styles.vs}>VS</Text>
        </View>

        <Column
          title="Product B"
          isLoading={second.isLoading}
          error={second.error}
          sections={
            second.data && (
              <>
                <View style={styles.header}>
                  <Text style={styles.productName}>
                    {second.data.name || secondName || 'Product B'}
                  </Text>
                  <Text style={styles.productMeta}>
                    {second.data.brand}
                    {second.data.quantity ? ` - ${second.data.quantity}` : ''}
                  </Text>
                  <View style={styles.tagRow}>
                    {second.data.diet.isVegan && (
                      <View
                        style={[styles.badge, { backgroundColor: colors.accent }]}
                      >
                        <Text style={styles.badgeText}>Vegan</Text>
                      </View>
                    )}
                    {!second.data.diet.isVegan && second.data.diet.isVegetarian && (
                      <View
                        style={[
                          styles.badge,
                          { backgroundColor: colors.primaryMuted },
                        ]}
                      >
                        <Text style={styles.badgeText}>Vegetarian</Text>
                      </View>
                    )}
                    {second.data.nutriScore && (
                      <View style={[styles.badge, styles.nutriBadge]}>
                        <Text style={styles.badgeText}>
                          Nutri-Score {second.data.nutriScore}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
                <NutritionList nutriments={second.data.nutriments} />
              </>
            )
          }
        />
      </View>

      {sharedNutrients.length > 0 && (
        <View style={styles.note}>
          <Text style={styles.noteText}>
            Showing nutrition facts per 100g. If a value is missing for one
            product, it will appear blank on that side.
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  subtitle: {
    color: colors.textSecondary,
    lineHeight: 20,
  },
  columns: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  column: {
    flex: 1,
    gap: spacing.md,
  },
  divider: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  vs: {
    color: colors.textSecondary,
    fontWeight: '800',
  },
  header: {
    gap: spacing.xs,
  },
  productName: {
    color: colors.textPrimary,
    fontWeight: '800',
    fontSize: 16,
  },
  productMeta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
  },
  badgeText: {
    color: '#0B0F19',
    fontWeight: '800',
    fontSize: 12,
  },
  nutriBadge: {
    backgroundColor: colors.primary,
  },
  loadingText: {
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  errorTitle: {
    color: colors.error,
    fontWeight: '800',
    fontSize: 14,
  },
  errorText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  note: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  noteText: {
    color: colors.textSecondary,
    lineHeight: 18,
  },
});
