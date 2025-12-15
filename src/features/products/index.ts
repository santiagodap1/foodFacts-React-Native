import { OpenFoodFactsRemoteDataSource } from './data/datasources/OpenFoodFactsRemoteDataSource';
import { OpenFoodFactsProductRepository } from './data/repositories/OpenFoodFactsProductRepository';
import { GetProductByBarcodeUseCase } from './domain/usecases/GetProductByBarcodeUseCase';
import { SearchProductsUseCase } from './domain/usecases/SearchProductsUseCase';
import { ProductFilterService } from './domain/services/ProductFilterService';

const dataSource = new OpenFoodFactsRemoteDataSource();
const repository = new OpenFoodFactsProductRepository(dataSource);
const productFilterService = new ProductFilterService();

export const productFeature = {
  searchProducts: new SearchProductsUseCase(repository, productFilterService),
  getProductByBarcode: new GetProductByBarcodeUseCase(repository),
};
