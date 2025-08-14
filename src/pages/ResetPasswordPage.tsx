import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false); // loading state
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash; 
    const params = new URLSearchParams(hash.replace("#", ""));
    const token = params.get("access_token");
    if (!token) {
      toast.error("Invalid or expired reset link");
      navigate("/auth");
    } else {
      setAccessToken(token);
    }
  }, [navigate]);

  const handleReset = async () => {
    if (loading) return; // prevent multiple clicks

    if (!password || !confirmPassword) {
      return toast.error("Please fill both fields");
    }
    if (password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    if (!accessToken) return toast.error("Invalid reset link");

    setLoading(true); // start loading
    try {
      await supabase.auth.setSession({ access_token: accessToken, refresh_token: accessToken });
      const { error } = await supabase.auth.updateUser({ password });

      if (error) toast.error(error.message);
      else {
        toast.success("Password updated successfully!");
        navigate("/auth");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false); // reset loading
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-center">Reset Password</h2>

        {/* New Password */}
        <div className="flex items-center border border-gray-300 rounded-md px-3 mb-4">
          <Lock size={18} className="text-gray-400 mr-2" />
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full py-2 outline-none text-gray-700"
          />
        </div>

        {/* Confirm Password */}
        <div className="flex items-center border border-gray-300 rounded-md px-3 mb-4">
          <Lock size={18} className="text-gray-400 mr-2" />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full py-2 outline-none text-gray-700"
          />
        </div>

        <button
          onClick={handleReset}
          disabled={loading} // disable while loading
          className={`w-full py-2 rounded-md text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>
      </div>
    </div>
  );
}
