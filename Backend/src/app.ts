import express from "express";
import cors from "cors";
import analyticsRoutes from "./routes/analyticsRoutes";
import orderRoutes from "./routes/orderRoutes";
import productRoutes from "./routes/productRoutes";
import settingsRoutes from "./routes/settingsRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/analytics", analyticsRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);
app.use("/api/settings", settingsRoutes);

export default app;