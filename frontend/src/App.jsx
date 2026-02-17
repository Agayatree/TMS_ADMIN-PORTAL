import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Status from "./pages/Status";
import Mapping from "./pages/Mapping";
import Ota from "./pages/Ota";
import Navbar from "./components/Navbar";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      {token && <Navbar />}

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/inventory" element={<PrivateRoute><Inventory /></PrivateRoute>} />
        <Route path="/status" element={<PrivateRoute><Status /></PrivateRoute>} />
        <Route path="/mapping" element={<PrivateRoute><Mapping /></PrivateRoute>} />
        <Route path="/ota" element={<PrivateRoute><Ota /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
