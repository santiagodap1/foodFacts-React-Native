import { useQuery } from '@tanstack/react-query';
import { useDebouncedValue } from '@/core/hooks/useDebouncedValue';
import { productFeature } from '../..';
import { Product } from '../../domain/entities/Product';
import { SearchCriteria } from '../../domain/value-objects/SearchCriteria';

export const useProductSearch = (criteria: SearchCriteria) => {
  const debouncedTerm = useDebouncedValue(criteria.term, 450);

  const normalizedNutriScores = (criteria.filters?.nutriScores ?? []).map(
    score => score.toUpperCase(),
  );

  const searchCriteria: SearchCriteria = {
    ...criteria,
    term: debouncedTerm,
    filters: {
      ...criteria.filters,
      nutriScores: normalizedNutriScores,
    },
  };

  return useQuery<Product[]>({
    queryKey: [
      'products',
      searchCriteria.term,
      searchCriteria.sort ?? 'relevance',
      searchCriteria.filters?.brand ?? '',
      searchCriteria.filters?.category ?? '',
      searchCriteria.filters?.diet ?? '',
      normalizedNutriScores.join(','),
    ],
    queryFn: () => productFeature.searchProducts.execute(searchCriteria),
    enabled: searchCriteria.term.trim().length >= 3,
  });
};
