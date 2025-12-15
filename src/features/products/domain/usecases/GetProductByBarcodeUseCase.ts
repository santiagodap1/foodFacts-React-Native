import { Product } from '../entities/Product';
import { ProductRepository } from '../repositories/ProductRepository';

export class GetProductByBarcodeUseCase {
  constructor(private readonly repository: ProductRepository) {}

  execute(barcode: string): Promise<Product> {
    const normalized = barcode.trim();
    return this.repository.getByBarcode(normalized);
  }
}
