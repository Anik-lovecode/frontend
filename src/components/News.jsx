import React from "react";

export default function News() {
  const newsList = [
    { title: "The challenges of the sowing campaign", date: "January 04, 2024", img: "/src/assets/images/news1.png" },
    { title: "The challenges of the sowing campaign", date: "January 04, 2024", img: "/src/assets/images/news1.png" },
    { title: "The challenges of the sowing campaign", date: "January 04, 2024", img: "/src/assets/images/news1.png" },
  ];

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-lg-6 col-md-12">
          <div className="left-section">
            <h6 className="mb-3">News & Updates</h6>
            <div className="news-list mb-4">
              {newsList.map((n, idx) => (
                <div key={idx} className="d-flex mb-3 align-items-center">
                  <img src={n.img} alt="news" className="news-thumb me-3" />
                  <div>
                    <p className="mb-1 fw-semibold">{n.title}</p>
                    <small className="text-muted">{n.date}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-6 col-md-12">
          <div className="right-section">
            <div className="row g-3">
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm">
                  <img src="/src/assets/images/news1.png" className="card-img-top" alt="Power" />
                  <div className="card-body">
                    <h6 className="card-title fw-semibold">The challenges of the sowing campaign</h6>
                    <small className="text-muted d-block mb-2">January 04, 2024</small>
                    <a href="#" className="text-danger fw-bold small">READ MORE</a>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm">
                  <img src="/src/assets/images/news2.png" className="card-img-top" alt="Energy" />
                  <div className="card-body">
                    <h6 className="card-title fw-semibold">The challenges of the sowing campaign</h6>
                    <small className="text-muted d-block mb-2">January 04, 2024</small>
                    <a href="#" className="text-danger fw-bold small">READ MORE</a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
