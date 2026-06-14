import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import List from "./pages/List";
import Details from "./pages/Details";
import Camera from "./pages/Camera";
import PhotoResult from "./pages/PhotoResult";
import Chart from "./pages/Chart";
import MapPage from "./pages/Map";

const App = () => {
  const location = useLocation();
  const isAuth = localStorage.getItem("isAuthenticated") === "true";
  const showNavbar = isAuth && location.pathname !== "/";

  return (
    <div className="min-h-screen bg-slate-50">
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/list"
          element={
            <ProtectedRoute>
              <List />
            </ProtectedRoute>
          }
        />
        <Route
          path="/details/:id"
          element={
            <ProtectedRoute>
              <Details />
            </ProtectedRoute>
          }
        />
        <Route
          path="/camera"
          element={
            <ProtectedRoute>
              <Camera />
            </ProtectedRoute>
          }
        />
        <Route
          path="/photo"
          element={
            <ProtectedRoute>
              <PhotoResult />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chart"
          element={
            <ProtectedRoute>
              <Chart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/map"
          element={
            <ProtectedRoute>
              <MapPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
