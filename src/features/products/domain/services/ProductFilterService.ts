import { Product } from '../entities/Product';
import {
  ProductFilters,
  SearchCriteria,
  SortOption,
} from '../value-objects/SearchCriteria';

export class ProductFilterService {
  apply(products: Product[], criteria: Omit<SearchCriteria, 'term'>): Product[] {
    const filtered = this.applyFilters(products, criteria.filters);
    return this.applySort(filtered, criteria.sort);
  }

  private applyFilters(
    products: Product[],
    filters?: ProductFilters,
  ): Product[] {
    if (!filters) {
      return products;
    }

    const nutriSet = new Set(
      (filters.nutriScores ?? []).map(score => score.toUpperCase()),
    );
    const brandQuery = filters.brand?.trim().toLowerCase();
    const categoryQuery = filters.category?.trim().toLowerCase();

    return products.filter(product => {
      const matchesNutri =
        nutriSet.size === 0 ||
        (product.nutriScore && nutriSet.has(product.nutriScore));

      const matchesBrand =
        !brandQuery || product.brand.toLowerCase().includes(brandQuery);

      const matchesCategory =
        !categoryQuery ||
        product.categories.some(category =>
          category.toLowerCase().includes(categoryQuery),
        );

      const matchesDiet =
        !filters.diet ||
        (filters.diet === 'vegan' && product.diet.isVegan) ||
        (filters.diet === 'vegetarian' && product.diet.isVegetarian);

      return matchesNutri && matchesBrand && matchesCategory && matchesDiet;
    });
  }

  private applySort(products: Product[], sort?: SortOption): Product[] {
    if (!sort || sort === 'relevance') {
      return products;
    }

    const clone = [...products];

    if (sort === 'name') {
      return clone.sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }),
      );
    }

    if (sort === 'nutriScore') {
      const rank: Record<string, number> = { A: 1, B: 2, C: 3, D: 4, E: 5 };
      return clone.sort((a, b) => {
        const scoreA = a.nutriScore ? rank[a.nutriScore] ?? 99 : 99;
        const scoreB = b.nutriScore ? rank[b.nutriScore] ?? 99 : 99;
        return scoreA - scoreB;
      });
    }

    return clone;
  }
}
