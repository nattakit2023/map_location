import React from "react";
import ReactDom from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { App as AntApp } from "antd";
import App from "./components/App.tsx";
import requireauth from "../src/authentication/requireauth";

const container = document.getElementById("root");
const root = ReactDom.createRoot(container);

root.render(
  <React.StrictMode>
    <AntApp>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <RequireAuth>
                <App />
              </RequireAuth>
            }
          ></Route>
        </Routes>
      </BrowserRouter>
    </AntApp>
  </React.StrictMode>,
);
