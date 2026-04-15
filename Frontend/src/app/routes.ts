import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { Analytics } from "./components/Analytics";
import { Orders } from "./components/Orders";
import { Settings } from "./components/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Analytics },
      { path: "orders", Component: Orders },
      { path: "settings", Component: Settings },
    ],
  },
]);
