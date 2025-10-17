import React from "react";

export default function PowerSection() {
  return (
    <section className="power-section py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6 col-md-12">
            <div className="left-box p-4 shadow-sm">
              <h6 className="text-warning fw-bold mb-2"><i>⚡ WHAT WE DO</i></h6>
              <h5 className="text-danger mb-3">
                The Department of Power,<br /> Government of West <br />Bengal,
              </h5>
              <p className="text-dark small-text mb-2">
                was established in 1972 to strengthen the state’s electricity infrastructure...
              </p>
            </div>
          </div>

          <div className="col-lg-6 col-md-12 right-bg d-flex align-items-center">
            <div className="important-pages bg-overlay p-4 rounded">
              <h6 className="fw-bold mb-3">Important Pages</h6>
              <ul className="timeline list-unstyled m-0 fw-medium">
                <li>Grievance</li>
                <li>License Renewal</li>
                <li>EODB</li>
                <li>Feedback</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
