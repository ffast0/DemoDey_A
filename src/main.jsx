import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { ThemeProvider } from "@material-tailwind/react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";
import "./untils/i18next"
const client = new QueryClient()


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider  client={client}>
    <BrowserRouter>
    <ThemeProvider>
      <App />
      <ToastContainer/>
    </ThemeProvider>
    </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
);
