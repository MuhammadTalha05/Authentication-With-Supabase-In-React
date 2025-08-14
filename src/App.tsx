import { useEffect } from "react";
import { supabase } from "./lib/supabaseClient";
import { useAuthStore } from "./store/authStore";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  const { setUser } = useAuthStore();

  useEffect(() => {
    // Get session on page load
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUser({ id: data.session.user.id, email: data.session.user.email! });
      }
    });

    // Listen for auth state changes
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email! });
      } else {
        setUser(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, [setUser]);

  return <AppRoutes />;
}
