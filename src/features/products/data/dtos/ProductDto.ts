export interface ProductDto {
  code: string;
  product_name: string;
  brands?: string;
  quantity?: string;
  categories_tags?: string[];
  nutriscore_grade?: string;
  ingredients_text_en?: string;
  image_url?: string;
  selected_images?: {
    front?: {
      display?: {
        en?: string;
      };
    };
  };
  nutriments?: Record<string, string | number>;
  labels_tags?: string[];
  ingredients_analysis_tags?: string[];
}
