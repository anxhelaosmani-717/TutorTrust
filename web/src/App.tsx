import { useEffect, useState } from "react";
import { api, User } from "./api";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("tt_token")) return setLoading(false);
    api
      .me()
      .then(setUser)
      .catch(() => localStorage.removeItem("tt_token"))
      .finally(() => setLoading(false));
  }, []);

  function handleAuth(token: string, u: User) {
    localStorage.setItem("tt_token", token);
    setUser(u);
  }

  function logout() {
    localStorage.removeItem("tt_token");
    setUser(null);
  }

  if (loading) return null;
  return user ? <Dashboard user={user} onLogout={logout} /> : <Auth onAuth={handleAuth} />;
}
