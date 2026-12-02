import React from "react";
import { createRoot } from "react-dom/client";
import { KageLandingPage } from "@designcodeio/threeui/components/KageLandingPage";
import "@designcodeio/threeui/style.css";

import "./style.css";

const kagePageUrl = new URL("./landing-pages/kage.html", window.location.href).href;
const kagePageRedirect = `<!doctype html><meta http-equiv="refresh" content="0;url=${kagePageUrl}">`;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <KageLandingPage
      srcDoc={kagePageRedirect}
      style={{ height: "100vh", minHeight: "100vh" }}
    />
  </React.StrictMode>,
);
