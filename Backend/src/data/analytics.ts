export interface RevenuePoint {
  month: string;
  revenue: number;
}

export interface OrdersPoint {
  day: string;
  orders: number;
}

export const revenueData: RevenuePoint[] = [
  { month: "Jan", revenue: 4200 },
  { month: "Feb", revenue: 3800 },
  { month: "Mar", revenue: 5100 },
  { month: "Apr", revenue: 4600 },
  { month: "May", revenue: 6200 },
  { month: "Jun", revenue: 5800 },
];

export const ordersData: OrdersPoint[] = [
  { day: "Mon", orders: 45 },
  { day: "Tue", orders: 52 },
  { day: "Wed", orders: 48 },
  { day: "Thu", orders: 61 },
  { day: "Fri", orders: 55 },
  { day: "Sat", orders: 67 },
  { day: "Sun", orders: 43 },
];

export const analyticsMetricChanges = {
  revenue: 12.5,
  orders: 8.2,
  customers: -2.4,
  growthRate: 5.1,
};

export const analyticsMetricValues = {
  revenue: 45231,
  orders: 1234,
  growthRate: 23.5,
};