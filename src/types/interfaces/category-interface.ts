export interface SubCategory {
  _id: string;
  name: string;
  parentCategory: string;
}

export interface Category {
  _id: string;
  name: string;
  subCategories: SubCategory[];
}
