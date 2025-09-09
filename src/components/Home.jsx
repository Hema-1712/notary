import React, { useEffect } from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Carousel Images
import image1 from '../assets/images/c1.webp';
import image2 from '../assets/images/c2.webp';
import image3 from '../assets/images/c3.webp';
import image4 from '../assets/images/c4.webp';

// Services Images
import cimage1 from '../assets/images/r1.jpg';
import cimage2 from '../assets/images/r2.jpg';
import cimage3 from '../assets/images/r3.jpg';
import cimage4 from '../assets/images/r4.jpg';
import cimage5 from '../assets/images/r5.jpg';
import cimage6 from '../assets/images/r6.jpg';

function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // FAQs
  const faqs = [
    { q: "How long does notarization take?", a: "Typically 10-15 minutes depending on the document." },
    { q: "Can I notarize documents online?", a: "Yes, we provide online notarization for eligible documents." },
    { q: "What documents require notarization?", a: "Affidavits, agreements, property papers, and other legal documents." },
  ];

  // Testimonials
  const testimonials = [
    { name: "Rohan S.", text: "DocuNotary made the notarization process simple and fast!", rating: 5 },
    { name: "Priya K.", text: "Very professional and reliable service. Highly recommended.", rating: 4 },
  ];

  // Services Categories
  const categories = [
    { name: "Food License", img: cimage1, path: "/service" },
    { name: "GST Registration", img: cimage2, path: "/service" },
    { name: "Accounting", img: cimage3, path: "/service" },
    { name: "Trademark", img: cimage4, path: "/service" },
    { name: "MSME Registration", img: cimage6, path: "/service" },
    { name: "Shop Act Registration", img: cimage5, path: "/service" },
  ];

  // Legal Tips
  const tips = [
    "Always carry a valid government ID for notarization.",
    "Keep notarized copies of property documents safe.",
    "Use digital notarization for faster, paperless verification."
  ];

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg shadow-sm px-4" style={{ backgroundColor: 'white' }} data-aos="fade-right">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold text-black" to="/">DOCUNOTARY</Link>
          <Link to="/">
            <img src={icon} alt="logo" className="img-fluid" style={{ width: '50px', height: '50px', borderRadius: '10px' }} />
          </Link>
          <button className="navbar-toggler bg-white mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-2"><Link to="/" className="nav-link text-black">HOME</Link></li>
              <li className="nav-item mx-2"><Link to="/service" className="nav-link text-black">OUR SERVICES</Link></li>
              <li className="nav-item mx-2"><Link to="/about" className="nav-link text-black">ABOUT US</Link></li>
              <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-black">GET IN TOUCH</Link></li>
              
              <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-black">BLOG</Link></li> 
                              <li className="nav-item mx-2"><Link to="/pricess" className="nav-link text-black">ESTIMATE PRICE</Link></li>
              
            </ul>
          </div>
        </div>
      </nav>

      {/* Carousel */}
      <div id="manualCarousel" className="carousel slide mt-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          {[image1, image2, image3, image4].map((img, idx) => (
            <div className={`carousel-item ${idx === 0 ? "active" : ""}`} key={idx}>
              <img src={img} className="d-block w-100" alt={`Slide ${idx + 1}`} />
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

        <div className="carousel-indicators">
          {[0, 1, 2, 3].map(i => (
            <button key={i} type="button" data-bs-target="#manualCarousel" data-bs-slide-to={i} className={i === 0 ? "active" : ""}></button>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="py-5 bg-dark">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-light">SERVICES</h2>
            <p className="text-light">Browse our wide range of Registrations</p>
          </div>
          <div className="row g-4 text-center">
            {categories.map((cat, index) => (
              <div className="col-md-2" key={index}>
                <div className="d-flex flex-column align-items-center">
                  <img src={cat.img} alt={cat.name} className="rounded-circle mb-2"
                    style={{ width: "120px", height: "120px", objectFit: "cover", border: "3px solid #eee" }} />
                  <h6 className="fw-bold text-light">{cat.name}</h6>
                  <Link to={cat.path} className="btn btn-success mt-2">Explore</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Testimonials */}
      <section className="others-section py-5">
        <div className="container">
          <div className="row g-4">

            {/* FAQs */}
            <div className="col-md-6">
              <h5 className="mb-3 text-light">FAQs</h5>
              <div className="accordion" id="faqAccordion">
                {faqs.map((faq, index) => (
                  <div className="accordion-item" key={index}>
                    <h2 className="accordion-header" id={`heading${index}`}>
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                        data-bs-target={`#collapse${index}`} aria-expanded="false" aria-controls={`collapse${index}`}>
                        {faq.q}
                      </button>
                    </h2>
                    <div id={`collapse${index}`} className="accordion-collapse collapse" aria-labelledby={`heading${index}`} data-bs-parent="#faqAccordion">
                      <div className="accordion-body">{faq.a}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="col-md-6">
              <h5 className="mb-3 text-light">Testimonials</h5>
              <div className="row g-3">
                {testimonials.map((t, index) => (
                  <div className="col-12" key={index}>
                    <div className="card shadow-sm border-0 h-100">
                      <div className="card-body">
                        <p className="card-text">"{t.text}"</p>
                        <div className="text-warning mb-2">
                          {"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}
                        </div>
                        <small className="text-dark">- {t.name}</small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Legal Tips */}
      <div className="container my-5">
        <h5 className="mb-3 text-center text-light">Quick Legal Tips</h5>
        <ul className="list-group list-group-flush text-center">
          {tips.map((tip, index) => (
            <li key={index} className="list-group-item">✅ {tip}</li>
          ))}
        </ul>
                      <Link className="btn btn-success mt-5 mb-5" to="/signin">Sign In</Link>

      </div>

      {/* Footer */}
      <footer>
        <div className="footer-content p-4 d-flex justify-content-around flex-wrap">
          <div className="footer-links">
            <h3>DOCUNOTARY</h3>
            <ul>
              <li><Link to="/" className="text-white">Home</Link></li>
              <li><Link to="/service" className="text-white">Our Services</Link></li>
              <li><Link to="/about" className="text-white">About us</Link></li>
              <li><Link to="/contact" className="text-white">Get In Touch</Link></li>
              <li><Link to="/blog" className="text-white">Blog</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>SUPPORT</h3>
            <ul>
              <li><a href="#" className="text-white">Terms</a></li>
              <li><a href="#" className="text-white">Help & Support</a></li>
              <li><a href="#" className="text-white">Privacy Policy</a></li>
              <li><a href="#" className="text-white">Articles</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>DEVELOPERS</h3>
            <ul>
              <li><a href="#" className="text-white">Support</a></li>
              <li><a href="#" className="text-white">Press</a></li>
              <li><a href="#" className="text-white">Legal</a></li>
              <li><a href="#" className="text-white">FAQs</a></li>
              <li><a href="#" className="text-white">Career</a></li>
              <li><a href="#" className="text-white">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-links">
            <h4 className="mb-3">Subscribe to Newsletter</h4>
            <p className="mb-3">Enter your email and receive updates & offers.</p>
            <form className="d-flex flex-column flex-sm-row gap-2">
              <input type="email" className="form-control" placeholder="Enter your email" required />
              <button className="btn btn-danger">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="icons mb-2">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-linkedin"></i>
            <i className="bi bi-pinterest"></i>
            <i className="bi bi-whatsapp"></i>
            <i className="bi bi-instagram"></i>
          </div>
          <p>DOCUNOTARY &copy; 2025 All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Home;
