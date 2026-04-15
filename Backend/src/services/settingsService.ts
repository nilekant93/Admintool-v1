import { settings, Settings } from "../data/settings";

type UpdateSettingsInput = {
  companyName: string;
  email: string;
  timezone: string;
  currency: string;
  autoApprove: boolean;
  emailNotifications: boolean;
  orderThreshold: number;
};

type UpdateSettingsResult =
  | {
      success: true;
      settings: Settings;
    }
  | {
      success: false;
      error: "INVALID_INPUT";
      message: string;
    };

const allowedTimezones = ["UTC-8", "UTC-5", "UTC+0", "UTC+1"];
const allowedCurrencies = ["USD", "EUR", "GBP", "JPY"];

export function getSettings(): Settings {
  return settings;
}

export function updateSettings(input: UpdateSettingsInput): UpdateSettingsResult {
  const companyName = input.companyName?.trim();
  const email = input.email?.trim();
  const timezone = input.timezone;
  const currency = input.currency;
  const autoApprove = input.autoApprove;
  const emailNotifications = input.emailNotifications;
  const orderThreshold = input.orderThreshold;

  if (!companyName) {
    return {
      success: false,
      error: "INVALID_INPUT",
      message: "Company name is required",
    };
  }

  if (!email || !email.includes("@")) {
    return {
      success: false,
      error: "INVALID_INPUT",
      message: "A valid email is required",
    };
  }

  if (!allowedTimezones.includes(timezone)) {
    return {
      success: false,
      error: "INVALID_INPUT",
      message: "Invalid timezone value",
    };
  }

  if (!allowedCurrencies.includes(currency)) {
    return {
      success: false,
      error: "INVALID_INPUT",
      message: "Invalid currency value",
    };
  }

  if (Number.isNaN(orderThreshold) || orderThreshold < 0) {
    return {
      success: false,
      error: "INVALID_INPUT",
      message: "Order threshold must be a valid non-negative number",
    };
  }

  settings.companyName = companyName;
  settings.email = email;
  settings.timezone = timezone;
  settings.currency = currency;
  settings.autoApprove = autoApprove;
  settings.emailNotifications = emailNotifications;
  settings.orderThreshold = orderThreshold;

  return {
    success: true,
    settings,
  };
}