interface Subcategory {
  category_id: number;
  category_name: string;
  category_slug: string;
}

export interface FilterOption {
  category_id: number;
  category_name: string;
  category_slug: string;
  subcategories: Subcategory[];
}
