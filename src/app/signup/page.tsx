"use client";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from  "@firebase/config"; // adjust path if needed
import { useRouter } from "next/navigation";

export default function Signup() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let newErrors: { email?: string; password?: string; general?: string } = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        console.log("✅ Signup successful");
        router.push("/"); // redirect after signup
      } catch (err: any) {
        console.error("❌ Signup failed:", err.message);
        setErrors({ general: err.message });
      }
    }
  };

  return (
   <section className="bg-primary text-light d-flex align-center justify-center min-vh-100">
      <div className="container">
        <div className="row justify-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card p-4 shadow">
              <h2 className="mb-3">Create Account</h2>

              {errors.general && (
                <div className="alert alert-danger mb-3">{errors.general}</div>
              )}

              <form onSubmit={handleSignup}>
                {/* Email Input */}
                <div className="form-group mb-3">
                  <label className="form-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.email && (
                    <small className="text-danger">{errors.email}</small>
                  )}
                </div>

                {/* Password Input */}
                <div className="form-group mb-4">
                  <label className="form-label" htmlFor="password">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.password && (
                    <small className="text-danger">{errors.password}</small>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-success btn-block w-100"
                >
                  Sign Up
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
