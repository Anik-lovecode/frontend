import React from "react";

export default function Header() {
  return (
    <div>
      {/* Top bar */}
      <div className="top-bar py-1 px-3">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="top-left d-flex gap-2">
            <span>STATE IN REG. LANGUAGE</span>
            <span>|</span>
            <span>GOVERNMENT OF STATE NAME</span>
          </div>
          <div className="top-right d-flex align-items-center gap-3">
            <div className="icon-set d-flex gap-2">
              <i className="bi bi-display"></i>
              <i className="bi bi-search"></i>
              <i className="bi bi-person"></i>
              <i className="bi bi-translate"></i>
            </div>
            <div className="language-switch">ENGLISH</div>
          </div>
        </div>
      </div>

      {/* Logo section */}
      <div className="logo-section py-3 px-3 d-flex flex-wrap justify-content-center align-items-center gap-4">
        <img src="/src/assets/images/image-1.png" alt="Logo 1" className="logo-img" />
        <img src="/src/assets/images/image-2.png" alt="Logo 2" className="logo-img" />
        <img src="/src/assets/images/image-3.png" alt="Logo 3" className="logo-img" />
        <img src="/src/assets/images/image-4.png" alt="Logo 4" className="logo-img" />
      </div>
    </div>
  );
}
