export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

export const products: Product[] = [
  {
    id: "PROD-001",
    name: "Premium Subscription",
    price: 299,
    description: "Access to premium features and priority support.",
  },
  {
    id: "PROD-002",
    name: "Pro License",
    price: 499,
    description: "Professional license for advanced usage and extended tools.",
  },
  {
    id: "PROD-003",
    name: "Enterprise Plan",
    price: 999,
    description: "Enterprise-level access for teams and organizations.",
  },
];