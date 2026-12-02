import React from "react";
import { createRoot } from "react-dom/client";
import { KageLandingPage } from "@designcodeio/threeui/components/KageLandingPage";
import "@designcodeio/threeui/style.css";

import "./style.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <KageLandingPage
      style={{ height: "100vh", minHeight: "100vh" }}
    />
  </React.StrictMode>,
);
