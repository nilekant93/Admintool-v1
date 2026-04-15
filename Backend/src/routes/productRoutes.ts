import { Router, Request, Response } from "express";
import {
  getAllProducts,
  createProduct,
  deleteProductById,
} from "../services/productService";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  const allProducts = getAllProducts();

  return res.status(200).json({
    products: allProducts,
  });
});

router.post("/", (req: Request, res: Response) => {
  const { name, price, description } = req.body as {
    name?: string;
    price?: number;
    description?: string;
  };

  const result = createProduct({
    name: name ?? "",
    price: typeof price === "number" ? price : Number(price),
    description: description ?? "",
  });

  if (!result.success) {
    return res.status(400).json({
      message: result.message,
    });
  }

  return res.status(201).json({
    message: "Product created successfully",
    product: result.product,
  });
});

router.delete("/:id", (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  const result = deleteProductById(id);

  if (!result.success) {
    return res.status(404).json({
      message: result.message,
    });
  }

  return res.status(200).json({
    message: "Product deleted successfully",
    deletedProduct: result.deletedProduct,
  });
});

export default router;