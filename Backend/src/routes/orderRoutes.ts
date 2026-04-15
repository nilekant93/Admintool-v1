import { Router, Request, Response } from "express";
import { getAllOrders, updateOrderStatus } from "../services/orderService";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  const allOrders = getAllOrders();

  res.status(200).json({
    orders: allOrders,
  });
});

router.patch("/:id/status", (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const { status } = req.body as { status?: string };

  const result = updateOrderStatus(id, status ?? "");

  if (!result.success) {
    if (result.error === "INVALID_STATUS") {
      return res.status(400).json({ message: result.message });
    }

    if (result.error === "NOT_FOUND") {
      return res.status(404).json({ message: result.message });
    }

    if (result.error === "NOT_PENDING") {
      return res.status(409).json({ message: result.message });
    }

    return res.status(500).json({ message: "Unknown error" });
  }

  return res.status(200).json({
    message: "Order status updated successfully",
    order: result.order,
  });
});

export default router;