import { httpClient, mapAxiosError } from '@/core/api/httpClient';
import { AppError } from '@/core/errors/AppError';
import { ProductDto } from '../dtos/ProductDto';

interface SearchResponse {
  products: ProductDto[];
}

interface ProductResponse {
  status: number;
  product?: ProductDto;
}

export class OpenFoodFactsRemoteDataSource {
  async searchProducts(term: string): Promise<ProductDto[]> {
    const body = [
      ['search_terms', term],
      ['search_simple', '1'],
      ['action', 'process'],
      ['page_size', '15'],
      ['json', '1'],
      [
        'fields',
        'code,product_name,brands,nutriscore_grade,quantity,selected_images,image_url,ingredients_text_en,categories_tags,nutriments,labels_tags,ingredients_analysis_tags',
      ],
    ]
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      .join('&');

    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'OpenFoodFactsRN/1.0',
    };

    try {
      const response = await httpClient.post<SearchResponse>(
        '/cgi/search.pl',
        body,
        { headers },
      );

      return response.data?.products ?? [];
    } catch (error) {
      try {
        const response = await httpClient.post<SearchResponse>(
          'https://ssl-api.openfoodfacts.org/cgi/search.pl',
          body,
          { headers },
        );
        return response.data?.products ?? [];
      } catch (fallbackError) {
        throw mapAxiosError(fallbackError);
      }
    }
  }

  async getProduct(barcode: string): Promise<ProductDto> {
    try {
      const response = await httpClient.get<ProductResponse>(
        `/api/v2/product/${barcode}.json`,
      );

      if (!response.data?.product) {
        throw new AppError('Product not found', 'NOT_FOUND', response.status);
      }

      return response.data.product;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw mapAxiosError(error);
    }
  }
}
