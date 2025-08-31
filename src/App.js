import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import AppRoutes from "./routes";

function App() {
  return (
    <Router>
      <div className="bg-light min-vh-100">
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
