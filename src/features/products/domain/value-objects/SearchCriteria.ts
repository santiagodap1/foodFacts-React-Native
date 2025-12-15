export type SortOption = 'relevance' | 'name' | 'nutriScore';

export type DietFilter = 'vegan' | 'vegetarian';

export interface ProductFilters {
  nutriScores?: string[];
  brand?: string;
  category?: string;
  diet?: DietFilter;
}

export interface SearchCriteria {
  term: string;
  sort?: SortOption;
  filters?: ProductFilters;
}
