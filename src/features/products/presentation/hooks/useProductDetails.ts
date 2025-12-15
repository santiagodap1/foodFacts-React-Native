import { useQuery } from '@tanstack/react-query';
import { productFeature } from '../..';
import { Product } from '../../domain/entities/Product';

export const useProductDetails = (barcode: string) => {
  return useQuery<Product>({
    queryKey: ['product', barcode],
    queryFn: () => productFeature.getProductByBarcode.execute(barcode),
    enabled: Boolean(barcode),
  });
};
