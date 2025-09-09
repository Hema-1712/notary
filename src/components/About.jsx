import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage from '../assets/images/a.jpg';
import { FaShieldAlt, FaClock, FaUsers, FaThumbsUp } from 'react-icons/fa';

function About() {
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
                <li className="nav-item mx-2"><Link to="/Service" className="nav-link text-black">OUR SERVICES</Link></li>

                 <li className="nav-item mx-2"><Link to="/about" className="nav-link text-black">ABOUT US</Link></li>
                <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-black">GET IN TOUCH</Link></li>
                 <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-black">BLOG</Link></li>
                 <li className="nav-item mx-2"><Link to="/pricess" className="nav-link text-black">ESTIMATE PRICE</Link></li>




              </ul>
                
            </div>
          
          </div>
           
      </nav>
  <div className="container text-light mt-5 mb-5">
        <div className="row align-items-center justify-content-center">
          
          {/* Left Image */}
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src={aimage}
              alt="Legal Documents"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Right Text */}
          <div className="col-md-6 text-light">
            <h2 className="mb-4 text-light">About Us</h2>
            <p>
              Welcome to <strong>DocuNotary</strong> – your trusted partner for secure and hassle-free notary and legal document services.
            </p>
            <p>
              At <strong>DocuNotary</strong>, we understand that handling legal documents can be complex and time-consuming. That’s why we provide a seamless, professional, and reliable platform to help individuals and businesses notarize, verify, and manage their documents efficiently.
            </p>
            <h5 className="mt-3">Our Mission:</h5>
            <p>To simplify the legal documentation process and make it accessible, secure, and convenient for everyone.</p>
            <h5>Our Vision:</h5>
            <p>To become the most trusted digital notary and legal document platform in India.</p>
          </div>

        </div>
      </div>
    


    <section className="why-choose-us py-5">
      <div className="container">
        <h2 className="text-center text-light mb-5">Why Choose Us</h2>
        <div className="row text-center">

          {/* Card 1 */}
          <div className="col-md-3 mb-4">
            <div className="card h-100 border-0 shadow-sm p-3">
              <FaUsers size={50} className="mb-3 text-primary" />
              <h5>Expert Professionals</h5>
              <p>Certified notaries and legal experts at your service.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-3 mb-4">
            <div className="card h-100 border-0 shadow-sm p-3">
              <FaClock size={50} className="mb-3 text-primary" />
              <h5>Convenient & Fast</h5>
              <p>Online and offline notarization with minimal hassle.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-3 mb-4">
            <div className="card h-100 border-0 shadow-sm p-3">
              <FaShieldAlt size={50} className="mb-3 text-primary" />
              <h5>Secure & Confidential</h5>
              <p>Your documents are safe with our encrypted systems.</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-md-3 mb-4">
            <div className="card h-100 border-0 shadow-sm p-3">
              <FaThumbsUp size={50} className="mb-3 text-primary" />
              <h5>Reliable Support</h5>
              <p>Friendly support team to guide you at every step.</p>
            </div>
          </div>

        </div>
      </div>
    </section>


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
  
  export default About;
  