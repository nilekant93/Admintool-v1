export interface Settings {
  companyName: string;
  email: string;
  timezone: string;
  currency: string;
  autoApprove: boolean;
  emailNotifications: boolean;
  orderThreshold: number;
}

export const settings: Settings = {
  companyName: "Acme Corp",
  email: "admin@acme.com",
  timezone: "UTC-5",
  currency: "USD",
  autoApprove: false,
  emailNotifications: true,
  orderThreshold: 500,
};