import { products, Product } from "../data/products";

type CreateProductInput = {
  name: string;
  price: number;
  description: string;
};

type CreateProductResult =
  | {
      success: true;
      product: Product;
    }
  | {
      success: false;
      error: "INVALID_INPUT";
      message: string;
    };

type DeleteProductResult =
  | {
      success: true;
      deletedProduct: Product;
    }
  | {
      success: false;
      error: "NOT_FOUND";
      message: string;
    };

export function getAllProducts(): Product[] {
  return products;
}

export function createProduct(input: CreateProductInput): CreateProductResult {
  const name = input.name?.trim();
  const description = input.description?.trim();
  const price = input.price;

  if (!name || !description || Number.isNaN(price) || price <= 0) {
    return {
      success: false,
      error: "INVALID_INPUT",
      message: "Name, description and a valid positive price are required",
    };
  }

  const product: Product = {
    id: `PROD-${Date.now()}`,
    name,
    price,
    description,
  };

  products.push(product);

  return {
    success: true,
    product,
  };
}

export function deleteProductById(id: string): DeleteProductResult {
  const productIndex = products.findIndex((product) => product.id === id);

  if (productIndex === -1) {
    return {
      success: false,
      error: "NOT_FOUND",
      message: "Product not found",
    };
  }

  const deletedProduct = products[productIndex];
  products.splice(productIndex, 1);

  return {
    success: true,
    deletedProduct,
  };
}