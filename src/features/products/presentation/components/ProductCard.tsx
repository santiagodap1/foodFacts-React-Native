import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors } from '@/app/theme/colors';
import { radius, spacing } from '@/app/theme/metrics';
import { Product } from '../../domain/entities/Product';

type Props = {
  product: Product;
  onPress?: (product: Product) => void;
  onToggleCompare?: (product: Product) => void;
  selectedForCompare?: boolean;
};

const nutriScoreColors: Record<string, string> = {
  A: '#22c55e',
  B: '#84cc16',
  C: '#f59e0b',
  D: '#f97316',
  E: '#ef4444',
};

export const ProductCard: React.FC<Props> = ({
  product,
  onPress,
  onToggleCompare,
  selectedForCompare = false,
}) => {
  const nutriScoreColor =
    (product.nutriScore && nutriScoreColors[product.nutriScore]) ||
    colors.textSecondary;

  return (
    <Pressable
      onPress={() => onPress?.(product)}
      style={({ pressed }) => [
        styles.container,
        pressed && { opacity: 0.9, transform: [{ scale: 0.995 }] },
      ]}
    >
      <View style={styles.imageWrapper}>
        {product.imageUrl ? (
          <ImageBackground
            source={{ uri: product.imageUrl }}
            style={styles.image}
            imageStyle={{ borderRadius: radius.md }}
          />
        ) : (
          <View style={[styles.image, styles.placeholder]}>
            <Text style={styles.placeholderText}>No image</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {product.name}
          </Text>
          {onToggleCompare && (
            <Pressable
              onPress={() => onToggleCompare(product)}
              style={[
                styles.compareChip,
                selectedForCompare && { backgroundColor: colors.primary },
              ]}
            >
              <Text
                style={[
                  styles.compareText,
                  selectedForCompare && { color: '#0B0F19' },
                ]}
              >
                {selectedForCompare ? 'Selected' : 'Compare'}
              </Text>
            </Pressable>
          )}
          {product.nutriScore && (
            <View
              style={[
                styles.nutriBadge,
                { backgroundColor: nutriScoreColor },
              ]}
            >
              <Text style={styles.nutriText}>{product.nutriScore}</Text>
            </View>
          )}
        </View>
        <Text style={styles.subtitle} numberOfLines={1}>
          {product.brand}
          {product.quantity ? ` - ${product.quantity}` : ''}
        </Text>
        <View style={styles.tags}>
          {product.categories.map(category => (
            <View key={category} style={styles.tag}>
              <Text style={styles.tagText} numberOfLines={1}>
                {category}
              </Text>
            </View>
          ))}
        </View>
        <View style={styles.dietRow}>
          {product.diet.isVegan && (
            <View style={[styles.tag, styles.dietTag, { backgroundColor: colors.accent }]}>
              <Text style={[styles.tagText, styles.dietText]}>Vegan</Text>
            </View>
          )}
          {!product.diet.isVegan && product.diet.isVegetarian && (
            <View
              style={[
                styles.tag,
                styles.dietTag,
                { backgroundColor: colors.primaryMuted },
              ]}
            >
              <Text style={[styles.tagText, styles.dietText]}>Vegetarian</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  imageWrapper: {
    width: 82,
    height: 82,
  },
  image: {
    flex: 1,
    borderRadius: radius.md,
  },
  placeholder: {
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  content: {
    flex: 1,
    gap: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  compareChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  compareText: {
    color: colors.textSecondary,
    fontWeight: '700',
    fontSize: 12,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
  },
  dietRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dietTag: {
    borderColor: 'transparent',
  },
  tagText: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  dietText: {
    color: '#0B0F19',
    fontWeight: '800',
  },
  nutriBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  nutriText: {
    color: '#0B0F19',
    fontWeight: '800',
  },
});
