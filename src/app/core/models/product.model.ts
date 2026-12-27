export interface Product {
  id: number;
  name: string;
  category: string;
  subCategory: string;
  description: string;
  capacity: string;
  features: string;
  icon: string;
  specificationNote: string;
  imageUrl?: string;
  sourceUrl?: string;
}
export interface ContactRequest {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
