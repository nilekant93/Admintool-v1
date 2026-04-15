"use client";

import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  Wallet,
  ShoppingBag,
  UsersRound,
  Activity,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Metric {
  value: number;
  change: number;
}

interface RevenuePoint {
  month: string;
  revenue: number;
}

interface OrdersPoint {
  day: string;
  orders: number;
}

interface AnalyticsResponse {
  metrics: {
    revenue: Metric;
    orders: Metric;
    customers: Metric;
    growthRate: Metric;
  };
  revenueData: RevenuePoint[];
  ordersData: OrdersPoint[];
}

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

function MetricCard({ title, value, change, icon }: MetricCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="text-muted-foreground">{title}</div>
        <div className="text-muted-foreground">{icon}</div>
      </div>

      <div className="text-foreground text-2xl font-semibold mb-2">{value}</div>

      <div className="flex items-center gap-1">
        {isPositive ? (
          <ArrowUp className="w-4 h-4 text-chart-2" />
        ) : (
          <ArrowDown className="w-4 h-4 text-destructive-foreground" />
        )}
        <span className={isPositive ? "text-chart-2" : "text-destructive-foreground"}>
          {Math.abs(change)}%
        </span>
        <span className="text-muted-foreground ml-1">vs last month</span>
      </div>
    </div>
  );
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function Analytics() {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("http://localhost:3001/api/analytics");

        if (!response.ok) {
          throw new Error("Failed to fetch analytics data");
        }

        const result: AnalyticsResponse = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    fetchAnalytics();
  }, []);

  if (loading) {
    return <div className="p-8 text-muted-foreground">Loading analytics...</div>;
  }

  if (error) {
    return <div className="p-8 text-destructive-foreground">Error: {error}</div>;
  }

  if (!data) {
    return <div className="p-8 text-muted-foreground">No analytics data available.</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-foreground mb-2 text-3xl font-bold">Analytics Overview</h1>
        <p className="text-muted-foreground">Last 30 days performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Revenue"
          value={formatCurrency(data.metrics.revenue.value)}
          change={data.metrics.revenue.change}
          icon={<Wallet className="w-8 h-8" />}
        />
        <MetricCard
          title="Orders"
          value={data.metrics.orders.value.toLocaleString("en-US")}
          change={data.metrics.orders.change}
          icon={<ShoppingBag className="w-8 h-8" />}
        />
        <MetricCard
          title="Customers"
          value={data.metrics.customers.value.toLocaleString("en-US")}
          change={data.metrics.customers.change}
          icon={<UsersRound className="w-8 h-8" />}
        />
        <MetricCard
          title="Growth Rate"
          value={`${data.metrics.growthRate.value}%`}
          change={data.metrics.growthRate.change}
          icon={<Activity className="w-8 h-8" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-foreground mb-6 text-xl font-semibold">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.269 0 0)" />
              <XAxis dataKey="month" stroke="oklch(0.708 0 0)" />
              <YAxis stroke="oklch(0.708 0 0)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.205 0 0)",
                  border: "1px solid oklch(0.269 0 0)",
                  borderRadius: "0.5rem",
                  color: "oklch(0.985 0 0)",
                }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="oklch(0.488 0.243 264.376)"
                strokeWidth={2}
                dot={{ fill: "oklch(0.488 0.243 264.376)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-foreground mb-6 text-xl font-semibold">Weekly Orders</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.ordersData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.269 0 0)" />
              <XAxis dataKey="day" stroke="oklch(0.708 0 0)" />
              <YAxis stroke="oklch(0.708 0 0)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.205 0 0)",
                  border: "1px solid oklch(0.269 0 0)",
                  borderRadius: "0.5rem",
                  color: "oklch(0.985 0 0)",
                }}
              />
              <Bar dataKey="orders" fill="oklch(0.696 0.17 162.48)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}