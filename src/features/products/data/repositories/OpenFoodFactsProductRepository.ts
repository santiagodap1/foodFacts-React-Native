import { Product } from '../../domain/entities/Product';
import { ProductRepository } from '../../domain/repositories/ProductRepository';
import { ProductDto } from '../dtos/ProductDto';
import { OpenFoodFactsRemoteDataSource } from '../datasources/OpenFoodFactsRemoteDataSource';

const nutrientConfig: Array<{ key: string; label: string }> = [
  { key: 'energy-kcal_100g', label: 'Energy (kcal/100g)' },
  { key: 'fat_100g', label: 'Fat (g/100g)' },
  { key: 'saturated-fat_100g', label: 'Saturated fat (g/100g)' },
  { key: 'carbohydrates_100g', label: 'Carbs (g/100g)' },
  { key: 'sugars_100g', label: 'Sugars (g/100g)' },
  { key: 'fiber_100g', label: 'Fiber (g/100g)' },
  { key: 'proteins_100g', label: 'Protein (g/100g)' },
  { key: 'salt_100g', label: 'Salt (g/100g)' },
];

export class OpenFoodFactsProductRepository implements ProductRepository {
  constructor(private readonly dataSource: OpenFoodFactsRemoteDataSource) {}

  async search(term: string): Promise<Product[]> {
    const products = await this.dataSource.searchProducts(term);
    return products.map(this.toDomain);
  }

  async getByBarcode(barcode: string): Promise<Product> {
    const product = await this.dataSource.getProduct(barcode);
    return this.toDomain(product);
  }

  private toDomain = (dto: ProductDto): Product => {
    const formattedCategories = (dto.categories_tags ?? [])
      .slice(0, 4)
      .map(category => category.replace(/^en:/, '').replace(/-/g, ' '))
      .map(category => category.charAt(0).toUpperCase() + category.slice(1));

    const imageFromSelection =
      dto.selected_images?.front?.display?.en ?? dto.image_url ?? undefined;

    const analysisTags = (dto.ingredients_analysis_tags ?? []).map(tag =>
      tag.toLowerCase(),
    );
    const labelTags = (dto.labels_tags ?? []).map(tag => tag.toLowerCase());
    const isVegan =
      analysisTags.includes('en:vegan') || labelTags.includes('en:vegan');
    const isVegetarian =
      analysisTags.includes('en:vegetarian') ||
      labelTags.includes('en:vegetarian');

    return {
      code: dto.code,
      name: dto.product_name || 'Unnamed product',
      brand: (dto.brands || 'Unknown brand').split(',')[0]?.trim(),
      quantity: dto.quantity,
      categories: formattedCategories,
      imageUrl: imageFromSelection,
      nutriScore: dto.nutriscore_grade?.toUpperCase(),
      ingredients: dto.ingredients_text_en,
      nutriments: this.mapNutriments(dto.nutriments),
      diet: {
        isVegan,
        isVegetarian,
      },
    };
  };

  private mapNutriments(
    nutriments?: Record<string, string | number>,
  ): Product['nutriments'] {
    if (!nutriments) {
      return [];
    }

    return nutrientConfig
      .map(({ key, label }) => {
        const rawValue = nutriments[key];
        if (rawValue === undefined || rawValue === null || rawValue === '') {
          return undefined;
        }

        const numericValue =
          typeof rawValue === 'string' ? Number(rawValue) : rawValue;
        const value = Number.isFinite(numericValue)
          ? `${numericValue.toFixed(1)}`
          : String(rawValue);

        return { label, value };
      })
      .filter(Boolean) as Product['nutriments'];
  }
}
