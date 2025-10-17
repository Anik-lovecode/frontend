import React, { useEffect, useState } from "react";

/* If you prefer import images (webpack style), import them at top:
   import g1 from "../assets/images/gallery-1.png";
   ...
   and use those variables in the array. */

const thumbs = [
  "/src/assets/images/gallery-1.png",
  "/src/assets/images/gallery-2.png",
  "/src/assets/images/gallery-3.png",
  "/src/assets/images/gallery-4.png",
];

export default function Gallery() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % thumbs.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="container my-4">
      <div className="row gallery-section align-items-center justify-content-center">
        <div className="col-lg-8 col-md-12 mb-3 text-center">
          <div className="main-image-container">
            <img src={thumbs[index]} alt="Main" id="mainImage" className="img-fluid rounded-4" />
          </div>
        </div>

        <div className="col-lg-4 col-md-12 d-flex flex-row align-items-center justify-content-center gap-3">
          {thumbs.map((t, i) => (
            <img
              key={i}
              src={t}
              className={`thumb img-fluid rounded-4 ${i === index ? "active" : ""}`}
              alt={`thumb ${i}`}
              onClick={() => setIndex(i)}
              style={{ cursor: "pointer" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
