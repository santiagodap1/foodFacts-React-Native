import { Product } from '../entities/Product';

export interface ProductRepository {
  search(term: string): Promise<Product[]>;
  getByBarcode(barcode: string): Promise<Product>;
}
