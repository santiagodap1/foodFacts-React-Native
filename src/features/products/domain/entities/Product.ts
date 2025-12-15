export interface Nutriment {
  label: string;
  value: string;
}

export interface Product {
  code: string;
  name: string;
  brand: string;
  quantity?: string;
  categories: string[];
  imageUrl?: string;
  nutriScore?: string;
  ingredients?: string;
  nutriments: Nutriment[];
  diet: {
    isVegan: boolean;
    isVegetarian: boolean;
  };
}
