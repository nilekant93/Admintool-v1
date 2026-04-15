import {
  revenueData,
  ordersData,
  analyticsMetricChanges,
  analyticsMetricValues,
} from "../data/analytics";
import { orders } from "../data/orders";

function getUniqueCustomerCount(): number {
  const uniqueCustomers = new Set(
    orders.map((order) => order.customerName.trim().toLowerCase())
  );

  return uniqueCustomers.size;
}

export function getAnalyticsData() {
  const customerCount = getUniqueCustomerCount();

  return {
    metrics: {
      revenue: {
        value: analyticsMetricValues.revenue,
        change: analyticsMetricChanges.revenue,
      },
      orders: {
        value: analyticsMetricValues.orders,
        change: analyticsMetricChanges.orders,
      },
      customers: {
        value: customerCount,
        change: analyticsMetricChanges.customers,
      },
      growthRate: {
        value: analyticsMetricValues.growthRate,
        change: analyticsMetricChanges.growthRate,
      },
    },
    revenueData,
    ordersData,
  };
}