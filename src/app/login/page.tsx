"use client";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from  "@firebase/config"; // adjust path if firebase.js is in root
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const router = useRouter();

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  let newErrors: { email?: string; password?: string } = {};

  // Validation (same as before)
  if (!formData.email) {
    newErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Enter a valid email";
  }
  if (!formData.password) {
    newErrors.password = "Password is required";
  } else if (formData.password.length < 6) {
    newErrors.password = "Password must be at least 6 characters";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length === 0) {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      console.log("✅ User logged in:", userCredential.user);

      // Redirect to homepage
      router.push("/");
    } catch (error: any) {
      console.error("❌ Login failed:", error);
      setErrors({ email: "Invalid email or password" });
    }
  }
};
  return (
     <section className="bg-primary text-light d-flex align-center justify-center min-vh-100">
      <div className="container">
        <div className="row justify-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card p-4 shadow">
              <h1 className="mb-2">Welcome Back</h1>
              <p className="text-muted mb-4">
                Sign in to your account to continue.
              </p>

              <form onSubmit={handleSubmit}>
                {/* Email Input */}
                <div className="form-group mb-3">
                  <label className="form-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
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
                    placeholder="Enter your password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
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
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
