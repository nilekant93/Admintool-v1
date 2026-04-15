"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

interface SettingsData {
  companyName: string;
  email: string;
  timezone: string;
  currency: string;
  autoApprove: boolean;
  emailNotifications: boolean;
  orderThreshold: number;
}

interface GetSettingsResponse {
  settings: SettingsData;
}

interface UpdateSettingsResponse {
  message: string;
  settings: SettingsData;
}

export function Settings() {
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSettings() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("http://localhost:3001/api/settings");

        if (!response.ok) {
          throw new Error("Failed to fetch settings");
        }

        const result: GetSettingsResponse = await response.json();
        setSettings(result.settings);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  const handleSave = async () => {
    if (!settings) return;

    try {
      setSaving(true);
      setError(null);
      setSaved(false);

      const response = await fetch("http://localhost:3001/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(settings),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save settings");
      }

      const updatedResult = result as UpdateSettingsResponse;
      setSettings(updatedResult.settings);
      setSaved(true);

      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-muted-foreground">Loading settings...</div>;
  }

  if (error && !settings) {
    return <div className="p-8 text-destructive-foreground">Error: {error}</div>;
  }

  if (!settings) {
    return <div className="p-8 text-muted-foreground">No settings available.</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your admin panel configuration</p>
      </div>

      <div className="max-w-2xl">
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h3 className="text-foreground mb-6">General</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-foreground mb-2">Company Name</label>
              <input
                type="text"
                value={settings.companyName}
                onChange={(e) =>
                  setSettings({ ...settings, companyName: e.target.value })
                }
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div>
              <label className="block text-foreground mb-2">Admin Email</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) =>
                  setSettings({ ...settings, email: e.target.value })
                }
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-foreground mb-2">Timezone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) =>
                    setSettings({ ...settings, timezone: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="UTC-8">UTC-8 (Pacific)</option>
                  <option value="UTC-5">UTC-5 (Eastern)</option>
                  <option value="UTC+0">UTC+0 (GMT)</option>
                  <option value="UTC+1">UTC+1 (CET)</option>
                </select>
              </div>

              <div>
                <label className="block text-foreground mb-2">Currency</label>
                <select
                  value={settings.currency}
                  onChange={(e) =>
                    setSettings({ ...settings, currency: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="JPY">JPY (¥)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h3 className="text-foreground mb-6">Order Management</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-foreground">Auto-approve orders</div>
                <div className="text-muted-foreground">
                  Automatically approve orders below threshold
                </div>
              </div>

              <button
                onClick={() =>
                  setSettings({ ...settings, autoApprove: !settings.autoApprove })
                }
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  settings.autoApprove ? "bg-sidebar-primary" : "bg-muted"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-background rounded-full transition-transform ${
                    settings.autoApprove ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="block text-foreground mb-2">
                Auto-approve Threshold ($)
              </label>
              <input
                type="number"
                value={settings.orderThreshold}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    orderThreshold: Number(e.target.value),
                  })
                }
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h3 className="text-foreground mb-6">Notifications</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-foreground">Email notifications</div>
                <div className="text-muted-foreground">
                  Receive email alerts for new orders
                </div>
              </div>

              <button
                onClick={() =>
                  setSettings({
                    ...settings,
                    emailNotifications: !settings.emailNotifications,
                  })
                }
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  settings.emailNotifications ? "bg-sidebar-primary" : "bg-muted"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-background rounded-full transition-transform ${
                    settings.emailNotifications ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-sidebar-primary text-sidebar-primary-foreground rounded-lg hover:bg-sidebar-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>

          {saved && (
            <span className="text-chart-2">Settings saved successfully</span>
          )}

          {error && settings && (
            <span className="text-destructive-foreground">Error: {error}</span>
          )}
        </div>
      </div>
    </div>
  );
}