import React, { useState } from "react";

export default function MapSection() {
  const [active, setActive] = useState("HYDRO");
  const buttons = [
    { label: "HYDRO", img: "/src/assets/images/m1.png" },
    { label: "SOLAR", img: "/src/assets/images/m2.png" },
    { label: "THERMAL", img: "/src/assets/images/m3.png" },
    { label: "PUMPED STORAGE", img: "/src/assets/images/m4.png" }
  ];

  return (
    <section className="map-section container-fluid py-4">
      <div className="container map-section1">
        <div className="row align-items-center">
          <div className="col-md-6 col-12">
            <h5 className="section-heading mb-0">Power Stations of West Bengal</h5>
          </div>
          <div className="col-md-6 col-12 text-end">
            <button className="district-btn">
              <img src="/src/assets/images/map-img.png" alt="icon" />
              District wise 33/11 KV Sub Stations
            </button>
          </div>
        </div>
      </div>

      <div className="row justify-content-center align-items-center img-fluid map-image">
        <div className="col-lg-10 col-md-10 col-12 position-relative">
          <div className="map-buttons d-flex flex-lg-column flex-row flex-wrap gap-3 position-absolute end-0 top-50 translate-middle-y me-3">
            {buttons.map((b) => (
              <button
                key={b.label}
                className={`circle-btn ${active === b.label ? "active" : ""}`}
                onClick={() => setActive(b.label)}
              >
                <img src={b.img} alt={b.label} />
                <span className="circle-text">{b.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
