import React from 'react';
import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors } from '@/app/theme/colors';
import { radius, spacing } from '@/app/theme/metrics';
import { RootStackParamList } from '@/app/navigation/types';
import { StateMessage } from '@/shared/components/StateMessage';
import { typography } from '@/shared/styles/typography';
import { NutritionList } from '../components/NutritionList';
import { useProductDetails } from '../hooks/useProductDetails';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export const ProductDetailScreen: React.FC<Props> = ({ route }) => {
  const { code } = route.params;
  const { data, isLoading, error, refetch } = useProductDetails(code);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} size="large" />
        <Text style={styles.loadingText}>Loading product...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.center}>
        <StateMessage
          title="Product unavailable"
          message="We could not load this product right now."
          actionLabel="Retry"
          onAction={refetch}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.imageWrapper}>
        {data.imageUrl ? (
          <ImageBackground
            source={{ uri: data.imageUrl }}
            resizeMode="cover"
            style={styles.image}
            imageStyle={{ borderRadius: radius.lg }}
          >
            {data.nutriScore && (
              <View style={styles.nutriTag}>
                <Text style={styles.nutriText}>Nutri-Score {data.nutriScore}</Text>
              </View>
            )}
          </ImageBackground>
        ) : (
          <View style={[styles.image, styles.placeholder]}>
            <Text style={styles.placeholderText}>No image available</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>{data.name}</Text>
        <Text style={styles.subtitle}>
          {data.brand}
          {data.quantity ? ` - ${data.quantity}` : ''}
        </Text>
        <View style={styles.dietRow}>
          {data.diet.isVegan && (
            <View style={[styles.dietTag, { backgroundColor: colors.accent }]}>
              <Text style={styles.dietText}>Vegan</Text>
            </View>
          )}
          {!data.diet.isVegan && data.diet.isVegetarian && (
            <View
              style={[styles.dietTag, { backgroundColor: colors.primaryMuted }]}
            >
              <Text style={styles.dietText}>Vegetarian</Text>
            </View>
          )}
        </View>
      </View>

      {data.categories.length > 0 && (
        <View style={styles.section}>
          <Text style={typography.sectionTitle}>Categories</Text>
          <View style={styles.tags}>
            {data.categories.map(category => (
              <View key={category} style={styles.tag}>
                <Text style={styles.tagText}>{category}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {data.ingredients && (
        <View style={styles.section}>
          <Text style={typography.sectionTitle}>Ingredients</Text>
          <Text style={typography.body}>{data.ingredients}</Text>
        </View>
      )}

      <View style={styles.section}>
        <Text style={typography.sectionTitle}>Nutrition per 100g</Text>
        <NutritionList nutriments={data.nutriments} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  imageWrapper: {
    height: 240,
  },
  image: {
    flex: 1,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  placeholderText: {
    color: colors.textSecondary,
  },
  nutriTag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderBottomRightRadius: radius.md,
  },
  nutriText: {
    color: '#0B0F19',
    fontWeight: '800',
  },
  section: {
    gap: spacing.sm,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  dietRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dietTag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
  },
  dietText: {
    color: '#0B0F19',
    fontWeight: '800',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  loadingText: {
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
});
