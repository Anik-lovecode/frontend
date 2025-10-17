import React from "react";

export default function Hero() {
  return (
    <section className="hero-banner d-flex align-items-center justify-content-center text-center text-white relative">
      <div className="overlay"></div>

      {/* Navbar (bootstrap-based) */}
      <nav className="navbar navbar-expand-lg fixed-top position-absolute navbar-dark w-100">
        <div className="container">
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav gap-lg-1">
              <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#">About Us</a></li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Policy</a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Policy 1</a></li>
                </ul>
              </li>
              {/* add other nav items */}
              <li className="nav-item"><a className="nav-link" href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container position-relative">
        <h1 className="ms-5 mb-3 text-start">
          Welcome to <span className="highlight">Department</span> <br />
          <span className="highlight">of Power</span> Government <br /> of West Bengal
        </h1>
      </div>
    </section>
  );
}
