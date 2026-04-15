export type OrderStatus = "pending" | "accepted" | "denied";

export interface Order {
  id: string;
  customerName: string;
  product: string;
  amount: number;
  date: string;
  status: OrderStatus;
}

export const orders: Order[] = [
  {
    id: "ORD-001",
    customerName: "Sarah Johnson",
    product: "Wireless Noise-Canceling Headphones",
    amount: 120,
    date: "2026-04-10",
    status: "pending",
  },
  {
    id: "ORD-002",
    customerName: "Michael Chen",
    product: "Smart Home Security Kit",
    amount: 499,
    date: "2026-04-10",
    status: "pending",
  },
  {
    id: "ORD-003",
    customerName: "Emma Williams",
    product: "4K Ultra HD Smart TV",
    amount: 999,
    date: "2026-04-09",
    status: "pending",
  },
  {
    id: "ORD-004",
    customerName: "David Martinez",
    product: "Fitness Tracker Band",
    amount: 49,
    date: "2026-04-09",
    status: "accepted",
  },
  {
    id: "ORD-005",
    customerName: "Lisa Anderson",
    product: "Home Office Desk Bundle",
    amount: 219,
    date: "2026-04-08",
    status: "denied",
  },
  {
    id: "ORD-006",
    customerName: "Sarah Johnson",
    product: "Wireless Charging Station",
    amount: 39,
    date: "2026-04-07",
    status: "accepted",
  },
];