import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors } from '@/app/theme/colors';
import { radius, spacing } from '@/app/theme/metrics';
import { RootStackParamList } from '@/app/navigation/types';
import { FilterPill } from '@/shared/components/FilterPill';
import { SearchInput } from '@/shared/components/SearchInput';
import { StateMessage } from '@/shared/components/StateMessage';
import { typography } from '@/shared/styles/typography';
import { ProductCard } from '../components/ProductCard';
import { useProductSearch } from '../hooks/useProductSearch';
import {
  ProductFilters,
  SortOption,
} from '../../domain/value-objects/SearchCriteria';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductSearch'>;

type HeaderProps = {
  term: string;
  onChangeTerm: (value: string) => void;
  onSubmit: () => void;
  filters: ProductFilters;
  sort: SortOption;
  onChangeSort: (value: SortOption) => void;
  clearFilters: () => void;
  toggleNutriScore: (score: string) => void;
  toggleDiet: (diet: NonNullable<ProductFilters['diet']>) => void;
  updateBrand: (value: string) => void;
  updateCategory: (value: string) => void;
};

const ProductSearchHeader: React.FC<HeaderProps> = ({
  term,
  onChangeTerm,
  onSubmit,
  filters,
  sort,
  onChangeSort,
  clearFilters,
  toggleNutriScore,
  toggleDiet,
  updateBrand,
  updateCategory,
}) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.hero}>
        <Text style={typography.subtitle}>Open Food Facts</Text>
        <Text style={typography.title}>Find honest product data</Text>
        <Text style={styles.heroCopy}>
          Search by product name or barcode and inspect nutrition details before
          you add items to your basket.
        </Text>
      </View>

      <SearchInput
        value={term}
        onChangeText={onChangeTerm}
        onClear={() => onChangeTerm('')}
        placeholder="Search by name or barcode"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
      />

      <View style={styles.filters}>
        <View style={styles.filterHeader}>
          <Text style={typography.sectionTitle}>Sort & Filters</Text>
          <Text style={styles.clear} onPress={clearFilters}>
            Clear
          </Text>
        </View>

        <View style={styles.group}>
          <Text style={styles.label}>Sort by</Text>
          <View style={styles.pillRow}>
            {(['relevance', 'name', 'nutriScore'] as SortOption[]).map(
              option => (
                <FilterPill
                  key={option}
                  label={
                    option === 'nutriScore'
                      ? 'Best Nutri-Score'
                      : option === 'name'
                        ? 'Name A-Z'
                      : 'Relevance'
                  }
                  selected={sort === option}
                  onPress={() => onChangeSort(option)}
                />
              ),
            )}
          </View>
        </View>

        <View style={styles.group}>
          <Text style={styles.label}>Nutri-Score</Text>
          <View style={styles.pillRow}>
            {['A', 'B', 'C', 'D', 'E'].map(score => (
              <FilterPill
                key={score}
                label={score}
                selected={filters.nutriScores?.includes(score) ?? false}
                onPress={() => toggleNutriScore(score)}
                style={{ width: 52, alignItems: 'center' }}
              />
            ))}
          </View>
        </View>

        <View style={styles.group}>
          <Text style={styles.label}>Diet</Text>
          <View style={styles.pillRow}>
            <FilterPill
              label="Vegan"
              selected={filters.diet === 'vegan'}
              onPress={() => toggleDiet('vegan')}
            />
            <FilterPill
              label="Vegetarian"
              selected={filters.diet === 'vegetarian'}
              onPress={() => toggleDiet('vegetarian')}
            />
          </View>
        </View>

        <View style={styles.group}>
          <Text style={styles.label}>Brand contains</Text>
          <TextInput
            value={filters.brand ?? ''}
            onChangeText={updateBrand}
            placeholder="e.g. Nestle"
            placeholderTextColor={colors.textSecondary}
            style={styles.textInput}
          />
        </View>

        <View style={styles.group}>
          <Text style={styles.label}>Category contains</Text>
          <TextInput
            value={filters.category ?? ''}
            onChangeText={updateCategory}
            placeholder="e.g. cereal"
            placeholderTextColor={colors.textSecondary}
            style={styles.textInput}
          />
        </View>
      </View>
    </View>
  );
};

export const ProductSearchScreen: React.FC<Props> = ({ navigation }) => {
  const [term, setTerm] = useState('');
  const [filters, setFilters] = useState<ProductFilters>({
    nutriScores: [],
  });
  const [sort, setSort] = useState<SortOption>('relevance');
  const [compareSelection, setCompareSelection] = useState<
    { code: string; name: string }[]
  >([]);

  const { data, isLoading, isFetching, error, refetch } = useProductSearch({
    term,
    filters,
    sort,
  });

  const products = useMemo(() => data ?? [], [data]);
  const isReadyToSearch = term.trim().length >= 3;

  const toggleNutriScore = (score: string) => {
    setFilters(prev => {
      const set = new Set(prev.nutriScores ?? []);
      const upper = score.toUpperCase();
      set.has(upper) ? set.delete(upper) : set.add(upper);
      return { ...prev, nutriScores: Array.from(set) };
    });
  };

  const toggleDiet = (diet: NonNullable<ProductFilters['diet']>) => {
    setFilters(prev => ({
      ...prev,
      diet: prev.diet === diet ? undefined : diet,
    }));
  };

  const updateBrand = (value: string) =>
    setFilters(prev => ({ ...prev, brand: value }));
  const updateCategory = (value: string) =>
    setFilters(prev => ({ ...prev, category: value }));

  const clearFilters = () => {
    setFilters({ nutriScores: [] });
    setSort('relevance');
  };

  const toggleCompareSelection = (product: (typeof products)[number]) => {
    setCompareSelection(prev => {
      const exists = prev.find(item => item.code === product.code);
      if (exists) {
        return prev.filter(item => item.code !== product.code);
      }
      if (prev.length >= 2) {
        return [...prev.slice(1), { code: product.code, name: product.name }];
      }
      return [...prev, { code: product.code, name: product.name }];
    });
  };

  const startCompare = () => {
    if (compareSelection.length === 2) {
      navigation.navigate('ProductCompare', {
        codes: [compareSelection[0].code, compareSelection[1].code],
        names: [compareSelection[0].name, compareSelection[1].name],
      });
    }
  };

  const isSelected = (code: string) =>
    compareSelection.some(item => item.code === code);

  const handleSelect = (product: (typeof products)[number]) => {
    navigation.navigate('ProductDetail', {
      code: product.code,
      name: product.name,
    });
  };

  const renderEmpty = () => {
    if (!isReadyToSearch) {
      return (
        <StateMessage
          title="Start searching"
          message="Type at least 3 characters to query Open Food Facts."
        />
      );
    }

    if (isLoading) {
      return (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.primary} size="large" />
          <Text style={styles.loadingText}>Looking for products...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <StateMessage
          title="We could not reach Open Food Facts"
          message={
            error instanceof Error
              ? error.message
              : 'Something went wrong. Please retry.'
          }
          actionLabel="Retry"
          onAction={refetch}
        />
      );
    }

    return (
      <StateMessage
        title="No products found"
        message="Try a different keyword or scan another barcode."
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        data={isReadyToSearch && !error ? products : []}
        keyExtractor={item => item.code}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={handleSelect}
            onToggleCompare={toggleCompareSelection}
            selectedForCompare={isSelected(item.code)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        ListHeaderComponent={
          <ProductSearchHeader
            term={term}
            onChangeTerm={setTerm}
            onSubmit={() => refetch()}
            filters={filters}
            sort={sort}
            onChangeSort={setSort}
            clearFilters={clearFilters}
            toggleNutriScore={toggleNutriScore}
            toggleDiet={toggleDiet}
            updateBrand={updateBrand}
            updateCategory={updateCategory}
          />
        }
        ListHeaderComponentStyle={styles.listHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        refreshing={isFetching}
        onRefresh={refetch}
        keyboardShouldPersistTaps="handled"
      />

      {compareSelection.length > 0 && (
        <View style={styles.compareBar}>
          <View style={styles.compareInfo}>
            <Text style={styles.compareTitle}>Compare</Text>
            <Text style={styles.compareText} numberOfLines={1}>
              {compareSelection.map(item => item.name).join(' vs ')}
            </Text>
          </View>
          <Pressable
            onPress={startCompare}
            disabled={compareSelection.length !== 2}
            style={[
              styles.compareButton,
              compareSelection.length !== 2 && { opacity: 0.5 },
            ]}
          >
            <Text style={styles.compareButtonText}>
              {compareSelection.length === 2 ? 'Compare now' : 'Select 2'}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  list: {
    flex: 1,
  },
  headerContainer: {
    gap: spacing.lg,
  },
  listHeader: {
    gap: spacing.lg,
  },
  hero: {
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heroCopy: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  loading: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  loadingText: {
    color: colors.textSecondary,
  },
  listContent: {
    paddingBottom: spacing.xl * 3,
  },
  compareBar: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  compareInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  compareTitle: {
    color: colors.textPrimary,
    fontWeight: '800',
  },
  compareText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  compareButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  compareButtonText: {
    color: '#0B0F19',
    fontWeight: '800',
  },
  filters: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clear: {
    color: colors.textSecondary,
    fontWeight: '700',
  },
  group: {
    gap: spacing.sm,
  },
  label: {
    color: colors.textSecondary,
    fontWeight: '600',
    fontSize: 13,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  textInput: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.textPrimary,
  },
});
