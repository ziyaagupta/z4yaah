import React from 'react';
import './Hero.css'; // Custom styles for overlay

function Hero() {
  return (
    <div>
      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">

          {/* 1st Carousel Item with Video and Text Overlay */}
          <div className="carousel-item active position-relative">
            <video
              className="d-block w-100"
              autoPlay
              muted
              loop
              playsInline
              style={{ objectFit: 'cover', height: '600px' }}
            >
              <source src="https://www.pexels.com/download/video/4474369/" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
              <h1 className="display-4 fw-bold text-white">Welcome to Burger'hub World 🍔</h1>
              <p className="lead text-white">Serving juicy burgers with a side of happiness.</p>
            </div>
          </div>

          {/* 2nd Carousel Item */}
          <div className="carousel-item position-relative">
            <video
              className="d-block w-100"
              autoPlay
              muted
              loop
              playsInline
              style={{ objectFit: 'cover', height: '600px' }}
            >
              <source src="https://www.pexels.com/download/video/6839670/" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
              <h1 className="display-4 fw-bold text-white">Taste the Spice 🔥</h1>
              <p className="lead text-white">Spicy burgers to light up your day.</p>
            </div>
          </div>

          {/* 3rd Carousel Item */}
          <div className="carousel-item position-relative">
            <video
              className="d-block w-100"
              autoPlay
              muted
              loop
              playsInline
              style={{ objectFit: 'cover', height: '600px' }}
            >
              <source src="https://www.pexels.com/download/video/5909484/" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
              <h1 className="display-4 fw-bold text-white">Fresh & Healthy 🥗</h1>
              <p className="lead text-white">Vegan and fresh burgers for every taste.</p>
            </div>
          </div>

        </div>

        {/* Carousel Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default Hero;
