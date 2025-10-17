import React from "react";

export default function About() {
  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-lg-6 col-md-12">
          <div className="left-section abt-bg">
            <img src="/src/assets/images/about-img.png" alt="Power Plant" className="img-fluid rounded shadow" />
          </div>
        </div>

        <div className="col-lg-6 col-md-12">
          <div className="right-section">
            <div className="mt-4">
              <h6 className="text-warning fw-bold"><i>⚡ About us</i></h6>
              <h5 className="text-danger">
                The West Bengal Power <br />Development Corporation Limited<br /> (WBPDCL)
              </h5>
              <p className="text-muted1">
                The West Bengal Power Development Corporation Limited (WBPDCL) is the state-owned power company...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
