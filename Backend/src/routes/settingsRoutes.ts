import { Router, Request, Response } from "express";
import { getSettings, updateSettings } from "../services/settingsService";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  const currentSettings = getSettings();

  return res.status(200).json({
    settings: currentSettings,
  });
});

router.put("/", (req: Request, res: Response) => {
  const {
    companyName,
    email,
    timezone,
    currency,
    autoApprove,
    emailNotifications,
    orderThreshold,
  } = req.body as {
    companyName?: string;
    email?: string;
    timezone?: string;
    currency?: string;
    autoApprove?: boolean;
    emailNotifications?: boolean;
    orderThreshold?: number | string;
  };

  const result = updateSettings({
    companyName: companyName ?? "",
    email: email ?? "",
    timezone: timezone ?? "",
    currency: currency ?? "",
    autoApprove: Boolean(autoApprove),
    emailNotifications: Boolean(emailNotifications),
    orderThreshold:
      typeof orderThreshold === "number"
        ? orderThreshold
        : Number(orderThreshold),
  });

  if (!result.success) {
    return res.status(400).json({
      message: result.message,
    });
  }

  return res.status(200).json({
    message: "Settings updated successfully",
    settings: result.settings,
  });
});

export default router;