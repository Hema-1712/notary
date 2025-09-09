import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Pricess() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
return (
      <>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg   shadow-sm px-4" style={{ backgroundColor: 'white' }} data-aos="fade-right">
          <div className="container-fluid">
            <Link className="navbar-brand text-black" to="/">DOCUNOTARY</Link>
            <Link to="/">
                                    <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                    </Link>
            <button className="navbar-toggler bg-white mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
  
            <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
              <ul className="navbar-nav">
                <li className="nav-item mx-2"><Link to="/" className="nav-link text-black">HOME</Link></li>
                <li className="nav-item mx-2"><Link to="/Service" className="nav-link text-black">CUR SERVICES</Link></li>

                 <li className="nav-item mx-2"><Link to="/about" className="nav-link text-black">ABOUT US</Link></li>
                <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-black">GET IN TOUCH</Link></li>
                 <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-black">BLOG</Link></li>
                 <li className="nav-item mx-2"><Link to="/pricess" className="nav-link text-black">ESTIMATE PRICE</Link></li>




              </ul>
                
            </div>
          
          </div>
           
      </nav>

<section className="py-5">
  <div className="container">
    <h2 className="text-center text-light mb-4">Get a Price Estimate</h2>
    <p className="text-center mb-4 text-light">Fill out the details below to receive an estimated cost for your legal document services.</p>
    
    <form className="row g-3">
      <div className="col-md-6">
        <input type="text" className="form-control" placeholder="Your Name" required />
      </div>
      <div className="col-md-6">
        <input type="email" className="form-control" placeholder="Your Email" required />
      </div>
      <div className="col-md-6">
        <input type="text" className="form-control" placeholder="Phone Number" required />
      </div>
      <div className="col-md-6">
        <select className="form-select" required>
          <option value="">Select Document Type</option>
          <option>Affidavit</option>
          <option>Property Agreement</option>
          <option>GST Registration</option>
          <option>Trademark Filing</option>
        </select>
      </div>
      <div className="col-md-6">
        <input type="number" className="form-control" placeholder="Number of Pages" required />
      </div>
      <div className="col-md-6">
        <select className="form-select" required>
          <option value="">Service Mode</option>
          <option>Online</option>
          <option>Offline</option>
        </select>
      </div>
      <div className="col-12">
        <textarea className="form-control" rows="4" placeholder="Additional Details"></textarea>
      </div>
      <div className="col-12 text-center">
        <button type="submit" className="btn btn-primary px-4">Get Estimate</button>
      </div>
    </form>
  </div>
</section>
<section className="py-5">
  <div className="container">
    <h2 className="text-center text-light mb-4">Our Awards & Recognition</h2>
    <p className="text-center text-light mb-5">
      We are proud to be recognized for our dedication and excellence in legal and notary services.
    </p>

    <div className="row g-4 text-center">
      {/* Award 1 */}
      <div className="col-md-4">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <i className="bi bi-trophy-fill text-warning fs-1 mb-3"></i>
            <h5 className="card-title">Best Legal Service 2023</h5>
            <p className="card-text">Awarded for excellence in customer satisfaction and document handling.</p>
          </div>
        </div>
      </div>

      {/* Award 2 */}
      <div className="col-md-4">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <i className="bi bi-award-fill text-success fs-1 mb-3"></i>
            <h5 className="card-title">Top Notary Service</h5>
            <p className="card-text">Recognized by National Notary Association for reliable services.</p>
          </div>
        </div>
      </div>

      {/* Award 3 */}
      <div className="col-md-4">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <i className="bi bi-star-fill text-primary fs-1 mb-3"></i>
            <h5 className="card-title">Excellence in Online Notary</h5>
            <p className="card-text">Honored for making notarization accessible through digital platforms.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="py-5  text-white">
  <div className="container">
    <h2 className="text-center text-light mb-4">Our Achievements</h2>
    <p className="text-center text-light mb-5">
      Trusted by thousands of clients across India for reliable notary and legal documentation.
    </p>

    <div className="row text-center">
      {/* Stat 1 */}
      <div className="col-md-3 col-6 mb-4">
        <h1 className="fw-bold text-success">10K+</h1>
        <p className='text-light'>Documents Notarized</p>
      </div>

      {/* Stat 2 */}
      <div className="col-md-3 col-6 mb-4">
        <h1 className="fw-bold text-warning">5K+</h1>
        <p className='text-light'>Happy Clients</p>
      </div>

      {/* Stat 3 */}
      <div className="col-md-3 col-6 mb-4">
        <h1 className="fw-bold text-info">15+</h1>
        <p className='text-light'>Years of Experience</p>
      </div>

      {/* Stat 4 */}
      <div className="col-md-3 col-6 mb-4">
        <h1 className="fw-bold text-danger">98%</h1>
        <p className='text-light'>Client Satisfaction</p>
      </div>
    </div>
  </div>
</section>

 {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                          <div className="footer-links">
<h3>DOCUNOTARY</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/Service">Our Services</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Get In Touch</Link></li>
               <li><Link to="/Blog">Learn</Link></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
                <li><a href="#">Terms</a></li>
                <li><a href="#">Help and Support</a></li>
                <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Articles</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>DEVELOPERS</h3>
              <ul>
                <li><a href="#">Support</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Legal</a></li>
                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Career</a></li>

                                <li><a href="#">Terms And Conditions</a></li>

              </ul>
            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
              <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" className="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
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
  
  export default Pricess;
  