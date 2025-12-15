import { Product } from '../entities/Product';
import { ProductRepository } from '../repositories/ProductRepository';
import { ProductFilterService } from '../services/ProductFilterService';
import { SearchCriteria } from '../value-objects/SearchCriteria';

export class SearchProductsUseCase {
  constructor(
    private readonly repository: ProductRepository,
    private readonly filterService: ProductFilterService,
  ) {}

  async execute(criteria: SearchCriteria): Promise<Product[]> {
    const query = criteria.term.trim();
    if (!query) {
      return [];
    }

    const products = await this.repository.search(query);
    return this.filterService.apply(products, {
      sort: criteria.sort,
      filters: criteria.filters,
    });
  }
}
