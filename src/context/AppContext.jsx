import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // LOAD USER FROM LOCALSTORAGE
  useEffect(() => {

    const savedUser =
      JSON.parse(localStorage.getItem("teachoraUser"));

    if (savedUser) {
      setUser(savedUser);
    }

    setLoading(false);

  }, []);

  // LOGIN FUNCTION
  const login = (data) => {

    setUser(data);

    localStorage.setItem(
      "teachoraUser",
      JSON.stringify(data)
    );
  };

  // LOGOUT FUNCTION
  const logout = () => {

    setUser(null);

    localStorage.removeItem("teachoraUser");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;