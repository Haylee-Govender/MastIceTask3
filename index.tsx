import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Create root div dynamically
const rootDiv = document.createElement("div");
rootDiv.id = "root";
document.body.appendChild(rootDiv);

// Set html and body to full viewport height and center content
document.documentElement.style.height = "100%"; // html
document.body.style.height = "100%";             // body
document.body.style.margin = "0";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.background = "#f0f8ff"; // light background

const root = ReactDOM.createRoot(rootDiv);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
