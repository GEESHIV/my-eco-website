export interface Product {
  id: string;
  name: string;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  images: string[];
  category: string;
  description: string;
  specifications: string[];
}

export interface Order {
  id: string;
  product: Product;
  customerDetails: CustomerDetails;
  quantity: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  orderDate: string;
}

export interface CustomerDetails {
  name: string;
  email: string;
  address: string;
  phone: string;
  pincode: string;
}