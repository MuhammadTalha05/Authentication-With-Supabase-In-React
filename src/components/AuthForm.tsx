import { useState } from "react";
import type { FC } from "react";
import { Mail, Lock, User } from "lucide-react";

interface AuthFormProps {
  isLogin: boolean;
  onSubmit: (data: { email: string; password: string; name?: string }) => void;
  onGoogleSignIn: () => void;
}

const AuthForm: FC<AuthFormProps> = ({ isLogin, onSubmit, onGoogleSignIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ email, password, ...(isLogin ? {} : { name }) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full">
      {/* Name Field */}
      {!isLogin && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <div className="flex items-center border border-gray-300 rounded-md px-3">
            <User size={18} className="text-gray-400 mr-2" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full py-2 outline-none text-gray-700"
              required
            />
          </div>
        </div>
      )}

      {/* Email Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <div className="flex items-center border border-gray-300 rounded-md px-3">
          <Mail size={18} className="text-gray-400 mr-2" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full py-2 outline-none text-gray-700"
            required
          />
        </div>
      </div>

      {/* Password Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div className="flex items-center border border-gray-300 rounded-md px-3">
          <Lock size={18} className="text-gray-400 mr-2" />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full py-2 outline-none text-gray-700"
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
      >
        {isLogin ? "Log In" : "Sign Up"}
      </button>

      {/* Forgot Password Text (only for login) */}
      {isLogin && (
        <p
          className="mt-2 mb-4 text-right font-semibold text-indigo-600 hover:underline cursor-pointer"
          onClick={() => window.location.href = "/forgot-password"}
        >
          Forgot Password?
        </p>
      )}

      {/* Divider */}
      <div className="flex items-center my-4">
        <div className="flex-grow border-t border-gray-300" />
        <span className="mx-3 text-gray-500 text-sm">or</span>
        <div className="flex-grow border-t border-gray-300" />
      </div>

      {/* Google Sign-in */}
      <button
        type="button"
        onClick={onGoogleSignIn}
        className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-md hover:bg-gray-50 transition"
      >
        <img
          src="https://www.gstatic.com/images/branding/product/1x/gsa_64dp.png"
          alt="Google"
          className="w-5 h-5"
        />
        Continue with Google
      </button>
    </form>
  );
};

export default AuthForm;
