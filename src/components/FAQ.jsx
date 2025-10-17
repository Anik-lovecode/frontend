import React from "react";

export default function FAQ() {
  return (
    <section className="faq-section position-relative text-white py-5">
      <div className="container position-relative">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-12 mb-4 mb-lg-0">
            <h2 className="fw-bold mb-3">Frequently asked questions</h2>
            <p className="mb-4">Would you like a more formal, playful, or minimalist tone?</p>
            <a href="#" className="btn btn-light d-inline-flex align-items-center text-white">
              SEE PROJECTS
              <span className="btn-arrow ms-2"><i className="fa-solid fa-angle-right"></i></span>
            </a>
          </div>

          <div className="col-lg-7 col-md-12">
            <div className="accordion" id="faqAccordion">
              {/* Keep bootstrap accordion markup; bootstrap JS handles collapse */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                    How can I apply for a CEI Safety Approval License?
                  </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body text-dark">
                    You can apply for a CEI Safety Approval License through the official Department of Power online portal.
                  </div>
                </div>
              </div>
              {/* ... other accordion items unchanged ... */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
