import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children }) {

  const { user, loading } = useContext(AuthContext);

  // WAIT UNTIL AUTH LOADS
  if (loading) {
    return (
      <div style={{ padding: "20px", color: "white" }}>
        Loading...
      </div>
    );
  }

  // NOT LOGGED IN → REDIRECT TO LOGIN
  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default ProtectedRoute;