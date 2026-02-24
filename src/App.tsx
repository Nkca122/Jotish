import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/pages/layout";
import Login from "@/pages/login";

import "./App.css";
import Dashboard from "@/pages/dashboard";
import ProtectedRoute from "./pages/protected-route";
import Details from "./pages/details";
import Analysis from "./pages/analysis";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Login />} />
            <Route
              path="dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="analysis"
              element={
                <ProtectedRoute>
                  <Analysis />
                </ProtectedRoute>
              }
            />
            <Route
              path="details"
              element={
                <ProtectedRoute>
                  <Details />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
