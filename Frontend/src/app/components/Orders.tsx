"use client";

import { useEffect, useState } from "react";
import { Check, X, Clock } from "lucide-react";

type OrderStatus = "pending" | "accepted" | "denied";

interface Order {
  id: string;
  customerName: string;
  product: string;
  amount: number;
  date: string;
  status: OrderStatus;
}

interface OrdersResponse {
  orders: Order[];
}

interface UpdateOrderResponse {
  message: string;
  order: Order;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOrders() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("http://localhost:3001/api/orders");

        if (!response.ok) {
          throw new Error("Failed to fetch orders");
        }

        const result: OrdersResponse = await response.json();
        setOrders(result.orders);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  async function updateStatus(orderId: string, status: "accepted" | "denied") {
    try {
      setUpdatingOrderId(orderId);
      setError(null);

      const response = await fetch(`http://localhost:3001/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update order status");
      }

      const updatedResult = result as UpdateOrderResponse;

      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? updatedResult.order : order))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setUpdatingOrderId(null);
    }
  }

  const pendingCount = orders.filter((order) => order.status === "pending").length;

  if (loading) {
    return <div className="p-8 text-muted-foreground">Loading orders...</div>;
  }

  if (error) {
    return <div className="p-8 text-destructive-foreground">Error: {error}</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-foreground mb-2 text-3xl font-bold">Order Management</h1>
        <p className="text-muted-foreground">
          {pendingCount} {pendingCount === 1 ? "order" : "orders"} awaiting review
        </p>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left px-6 py-4 text-foreground">Order ID</th>
              <th className="text-left px-6 py-4 text-foreground">Customer</th>
              <th className="text-left px-6 py-4 text-foreground">Product</th>
              <th className="text-left px-6 py-4 text-foreground">Amount</th>
              <th className="text-left px-6 py-4 text-foreground">Date</th>
              <th className="text-left px-6 py-4 text-foreground">Status</th>
              <th className="text-left px-6 py-4 text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border last:border-0 hover:bg-muted/30"
              >
                <td className="px-6 py-4 text-foreground">{order.id}</td>
                <td className="px-6 py-4 text-foreground">{order.customerName}</td>
                <td className="px-6 py-4 text-muted-foreground">{order.product}</td>
                <td className="px-6 py-4 text-foreground">{formatCurrency(order.amount)}</td>
                <td className="px-6 py-4 text-muted-foreground">{order.date}</td>
                <td className="px-6 py-4">
                  {order.status === "pending" && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent text-accent-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      Pending
                    </span>
                  )}

                  {order.status === "accepted" && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-chart-2/20 text-chart-2">
                      <Check className="w-3.5 h-3.5" />
                      Accepted
                    </span>
                  )}

                  {order.status === "denied" && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-destructive/20 text-destructive-foreground">
                      <X className="w-3.5 h-3.5" />
                      Denied
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {order.status === "pending" ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateStatus(order.id, "accepted")}
                        disabled={updatingOrderId === order.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-chart-2 text-background hover:bg-chart-2/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Check className="w-4 h-4" />
                        Accept
                      </button>

                      <button
                        onClick={() => updateStatus(order.id, "denied")}
                        disabled={updatingOrderId === order.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-destructive text-background hover:bg-destructive/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <X className="w-4 h-4" />
                        Deny
                      </button>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}