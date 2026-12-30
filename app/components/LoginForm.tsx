"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "../dtos/auth.dto";
import Link from "next/link";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
    mode: "onTouched",
    defaultValues: {
      rememberMe: false,
    },
  });

  const onSubmit = (data: LoginDto) => {
    console.log("Login Data:", data);
    alert("Ready to send to backend");
  };

  return (
    <div className="form-card login-card">

      <div className="form-heading">
        <span className="eyebrow">ALREADY ONE OF US?</span>
        <h2>Welcome back</h2>
        <p>Your next great experience is waiting.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>

        {/* EMAIL OR PHONE */}
        <div className="field-group">
          <label>Email address or phone</label>
          <input
            type="text"
            placeholder="Enter your email or phone number"
            {...register("identifier")}
          />

          {errors.identifier && (
            <p className="error-message">
              {errors.identifier.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="field-group">
          <label>Password</label>

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password")}
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {errors.password && (
            <p className="error-message">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* REMEMBER ME */}
        <div className="login-options">
          <label className="remember-row">
            <input
              type="checkbox"
              {...register("rememberMe")}
            />
            Remember me
          </label>

          <span className="forgot-link">
            Forgot password?
          </span>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="primary-button"
          disabled={isSubmitting}
        >
          Sign in <span>→</span>
        </button>

      </form>

      <div className="or-divider">
        <span>or use your email</span>
      </div>

      {/* GOOGLE BUTTON */}
      <button
        type="button"
        className="google-button"
        onClick={() => alert("Google authentication coming soon")}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
          />
          <path
            fill="#34A853"
            d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
          />
          <path
            fill="#FBBC05"
            d="M12.6 27.7a12 12 0 0 1 0-7.4V15H5.8a20 20 0 0 0 0 18Z"
          />
          <path
            fill="#EA4335"
            d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3c1.6-4.8 6.1-8.2 11.4-8.2Z"
          />
        </svg>

        Continue with Google
      </button>

      <p className="switch-auth">
        New to QEvent?
        <Link href="/register"> Create an account →</Link>
      </p>

    </div>
  );
}