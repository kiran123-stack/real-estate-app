"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <div className="container">
        <div className="row d-flex justify-content-between">
          
          {/* Brand / About */}
          <div className="col-md-4 mb-4">
            <h4 className="text-primary mb-3">MyRealEstate</h4>
            <p className="small">
              Helping families find their dream homes and investors secure valuable properties
              for over 20 years.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link href="/" className="nav-link">Home</Link></li>
              <li><Link href="/properties" className="nav-link">Properties</Link></li>
              <li><Link href="/about" className="nav-link">About</Link></li>
              <li><Link href="/contact" className="nav-link">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Contact</h5>
            <p className="small mb-1">123 Main Street, Los Angeles, CA</p>
            <p className="small mb-1">Email: info@myrealestate.com</p>
            <p className="small mb-3">Phone: (123) 456-7890</p>
            <Link href="/contact" className="btn btn-primary btn-sm">Get in Touch</Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-center mt-4 pt-3 border-top border-secondary">
          <p className="small mb-0">
            © {new Date().getFullYear()} MyRealEstate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
