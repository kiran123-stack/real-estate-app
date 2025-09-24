"use client";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="bg-primary text-light p-5">
      <div className="container">
        <h2 className="text-center mb-3">Contact Us</h2>
        <p className="text-center text-white mb-4">
          Have a question or want to work with us? Fill out the form below, and
          we'll get back to you as soon as possible.
        </p>

        <div className="row">
          {/* Contact Form */}
          <div className="col-6 col-12">
            <form onSubmit={handleSubmit} className="card p-4">
              {submitted && (
                <div className="alert alert-success mb-3">
                  Message sent successfully!
                </div>
              )}

              <div className="form-group mb-3">
                <label className="form-label" htmlFor="name">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-control"
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label" htmlFor="email">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-control"
                />
              </div>

              <div className="form-group mb-4">
                <label className="form-label" htmlFor="message">
                  Your Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  placeholder="Enter your message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="form-control"
                />
              </div>

              <button type="submit" className="btn btn-success ">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info + Map */}
          <div className="col-6 col-12 d-flex flex-column gap">
            <div className="card p-4 mb-3">
              <h3 className="mb-2">Our Office</h3>
              <p>123 Real Estate Ave, Los Angeles, CA 90001</p>
              <p>Email: info@realestate.com</p>
              <p>Phone: +1 (123) 456-7890</p>
            </div>

            <div className="card overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.2386749513546!2d-118.24368438478266!3d34.05223418060832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7c1b0c3b8b7%3A0x9e8bdfadf27d1c2d!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1695401234567!5m2!1sen!2sus"
                width="100%"
                height="350"
                allowFullScreen
                loading="lazy"
                className="border-0 w-100"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
