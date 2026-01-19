import React from "react";
import "./Contact.css";
import Footer from "./Footer";

const Contact = () => {
  return (
    <>
    <div className="contact-page">
      {/* Left Form Section */}
      <div className="form-section">
        <h2>Contact Us</h2>

        <div className="row">
          <div className="field">
            <label>Name</label>
            <input type="text" />
          </div>

          <div className="field">
            <label>Email</label>
            <input type="email" />
          </div>
        </div>

        <div className="field">
          <label>Message</label>
          <textarea rows="5"></textarea>
        </div>

        <button className="submit-btn">Submit</button>
      </div>

      {/* Right Info Section */}
      <div className="info-section">
        <div className="info-item">
          <div className="icon">📍</div>
          <div>
            <h4>Office Address</h4>
            <p>265 New Ave, California City-100, USA.</p>
          </div>
        </div>

        <div className="info-item">
          <div className="icon">✉️</div>
          <div>
            <h4>Send Message</h4>
            <p>info@yourdomin.com</p>
          </div>
        </div>

        <div className="info-item">
          <div className="icon">📞</div>
          <div>
            <h4>Call Us</h4>
            <p>(+0123) 2345 56789</p>
          </div>
        </div>
      </div>
    </div>
{/* ******************************8 map section ***********************8 */}


<div className="map-wrapper">
  <div className="map-section">
    <iframe
      title="Pune Location"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.219765197901!2d73.8629674!3d18.5246164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1733840000000"
      width="100%"
      height="300"
      style={{ border: 0 }}
      loading="lazy"
    ></iframe>
  </div>
</div>

<div className="pt-3">

  <Footer></Footer>
</div>

    </>
  );
};

export default Contact;
