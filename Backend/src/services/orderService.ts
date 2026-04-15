import { orders, Order, OrderStatus } from "../data/orders";

type UpdateOrderStatusResult =
  | {
      success: true;
      order: Order;
    }
  | {
      success: false;
      error: "NOT_FOUND" | "INVALID_STATUS" | "NOT_PENDING";
      message: string;
    };

const allowedStatuses: OrderStatus[] = ["accepted", "denied"];

export function getAllOrders(): Order[] {
  return orders;
}

export function getOrderById(id: string): Order | undefined {
  return orders.find((order) => order.id === id);
}

export function updateOrderStatus(
  id: string,
  status: string
): UpdateOrderStatusResult {
  const order = getOrderById(id);

  if (!order) {
    return {
      success: false,
      error: "NOT_FOUND",
      message: "Order not found",
    };
  }

  if (!allowedStatuses.includes(status as OrderStatus)) {
    return {
      success: false,
      error: "INVALID_STATUS",
      message: "Invalid status value",
    };
  }

  if (order.status !== "pending") {
    return {
      success: false,
      error: "NOT_PENDING",
      message: "Only pending orders can be updated",
    };
  }

  order.status = status as OrderStatus;

  return {
    success: true,
    order,
  };
}