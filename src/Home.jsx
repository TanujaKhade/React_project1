

import React from 'react'
import Footer from './Footer'
import './Home.css'

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      {/* <div
        className="d-flex align-items-center"
        style={{
          backgroundImage: "url('sofa.jpg')",
          minHeight: "400px",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-6 text-center text-md-start">
              <h1 className="pt-5">Modern And Elegant Furniture</h1>
              <p>
                Showcase your furniture collections in the most appealing way,
                driving customer engagement and boosting sales.
              </p>
            </div>
          </div>
        </div>
      </div> */}


      <div
      className="d-flex align-items-center"
      style={{
        minHeight: "90vh",
        backgroundImage: "url('sofa.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h1 style={{ fontSize: "3.5rem", fontWeight: "300" }}>
              Modern & Elegant <br /> Furniture
            </h1>

            <p className="mt-3 text-secondary">
              Showcase your furniture collections most appealing way
              driving customer engagement and boosting sales.
            </p>

           
        <button className="hero-btn-outline"> Shop Now →</button>


          </div>
        </div>
      </div>
    </div>

      {/* SHOP BY CATEGORY */}
      <div className="container py-5">
        <div className="row text-center">
          <h1>Shop by Category</h1>
          <p>Discover everything you need through the categories!</p>
        </div>

        <div className="row g-4 justify-content-center mt-4">
          <div className="col-6 col-md-3 col-lg-2">
            <div className="card text-center">
              <img src="s1.png" className="img-fluid" alt="" />
              <p className="fs-5 pt-2">Bed Room</p>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <div className="card text-center">
              <img src="s2.png" className="img-fluid" alt="" />
              <p className="fs-5 pt-2">Living Room</p>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <div className="card text-center">
              <img src="s3.png" className="img-fluid" alt="" />
              <p className="fs-5 pt-2">Office</p>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <div className="card text-center">
              <img src="s4.png" className="img-fluid" alt="" />
              <p className="fs-5 pt-2">Accessories</p>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURED PRODUCTS */}
      <div className="container py-5">
        <div className="row text-center mb-4">
          <h1>Featured Products</h1>
          <p>Explore the best of Furnisy Featured Collection.</p>
        </div>

        <div className="row g-4">
          <div className="col-3 col-md-3">
            <div className="card h-100 text-center">
              <img src="f2.png" className="img-fluid" alt="" />
              <div className="card-body">
                <p>Modern Dark Wood Chair</p>
                <i className="bi bi-currency-dollar">299.00</i>
              </div>
            </div>
          </div>

          <div className="col-3 col-md-3">
            <div className="card h-100 text-center">
              <img src="f3.png" className="img-fluid" alt="" />
              <div className="card-body">
                <p>Modern Tolik Chair</p>
                <i className="bi bi-currency-dollar">199.00</i>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="card h-100 text-center">
              <img src="f4.png" className="img-fluid" alt="" />
              <div className="card-body">
                <p>Modern Accent Chair</p>
                <i className="bi bi-currency-dollar">199.00</i>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="card h-100 text-center">
              <img src="f5.png" className="img-fluid" alt="" />
              <div className="card-body">
                <p>Cherie Chair</p>
                <i className="bi bi-currency-dollar">199.00</i>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="card h-100 text-center">
              <img src="f6.png" className="img-fluid" alt="" />
              <div className="card-body">
                <p>Modular Sofa with Wood</p>
                <i className="bi bi-currency-dollar">399.00</i>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="card h-100 text-center">
              <img src="f7.png" className="img-fluid" alt="" />
              <div className="card-body">
                <p>Ergonomic Cabinet</p>
                <i className="bi bi-currency-dollar">149.25</i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* INSPIRE SECTION */}
      <div className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-md-4">
            <img src="b1.png" className="img-fluid" alt="" />
          </div>

          <div className="col-md-6">
            <h1>Be Inspired...</h1>
            <p>
              Are you planning on redecorating your living room or freshening
              things up a bit?
            </p>

            <p><i className="bi bi-check2"></i> Effortless browsing experience</p>
            <p><i className="bi bi-check2"></i> Access to top designers</p>
            <p><i className="bi bi-check2"></i> Secure payment options</p>

            <button className="btn btn-dark btn-lg mt-3">
              Shop Living Room <i className="bi bi-arrow-up-right-circle-fill"></i>
            </button>
          </div>
        </div>
      </div>

      {/* VIDEO */}
      <div className="container my-5">
        <video className="w-100" controls>
          <source src="/video.mp4" type="video/mp4" />
        </video>
      </div>

      <Footer />
    </>
  )
}

export default Home
