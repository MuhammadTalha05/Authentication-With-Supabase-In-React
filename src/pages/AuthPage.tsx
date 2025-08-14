import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import AuthForm from "../components/AuthForm";
import ImageSlider from "../components/ImageSlider";
import { supabase } from "../lib/supabaseClient";
import { useAuthStore } from "../store/authStore";

export default function AuthPage() {
  const { login, signup } = useAuthStore();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleAuthSubmit = async ({
    email,
    password,
    name,
  }: {
    email: string;
    password: string;
    name?: string;
  }) => {
    try {
      const { error } = isLogin
        ? await login(email, password)
        : await signup(email, password, name);

      if (error) toast.error(error.message || error);
      else {
        toast.success(isLogin ? "Logged in successfully" : "Account created");
        navigate("/dashboard");
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleGoogleSignIn = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });
    if (error) toast.error(error.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">
      <div className="bg-white rounded-2xl shadow-lg flex overflow-hidden max-w-5xl w-full">
        {/* Left: Slider */}
        <div className="w-1/2 hidden md:block">
          <ImageSlider />
        </div>

        {/* Right: Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            {isLogin ? "Welcome Back 👋" : "Create Your Account"}
          </h2>
          <p className="text-gray-500 mb-6 text-center">
            {isLogin
              ? "Login to continue shopping"
              : "Sign up to start your journey"}
          </p>

          {/* Auth Form with props */}
          <AuthForm
            isLogin={isLogin}
            onSubmit={handleAuthSubmit}
            onGoogleSignIn={handleGoogleSignIn}
          />

          {/* Toggle Login / Signup */}
          <p className="mt-6 text-center text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <span
              onClick={() => setIsLogin(!isLogin)}
              className="text-indigo-600 font-medium hover:underline cursor-pointer"
            >
              {isLogin ? "Sign Up" : "Log In"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
