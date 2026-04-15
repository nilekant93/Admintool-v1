import { Router, Request, Response } from "express";
import { getAnalyticsData } from "../services/analyticsService";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  const analyticsData = getAnalyticsData();

  res.status(200).json(analyticsData);
});

export default router;