import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt,FaEnvelope } from 'react-icons/fa';

function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Thank you! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };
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

  

    <section className="contact-section py-5" style={{ backgroundColor: 'wheat' }}>
      <div className="container">
        <h2 className="text-center mb-5">Get in Touch</h2>
        <div className="row">

          {/* Contact Info */}
          <div className="col-md-5 mb-4">
            <h5>Contact Information</h5>
            <p>
              <FaWhatsapp className="me-2 text-success" />
              <a href="https://wa.me/919442482810" target="_blank" rel="noreferrer">
                +91 9442482810
              </a>
            </p>
            <p>
              <FaPhoneAlt className="me-2 text-primary" />
              <a href="tel:+919442482810">+91 9442482810</a>
            </p>
            <p>
              <FaMapMarkerAlt className="me-2 text-danger" />
              123 Legal Lane, Mumbai, India
            </p>

            {/* Google Map */}
            <div className="mt-3">
              <iframe
                title="location-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.123456!2d72.877426!3d19.076090!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c63b6e9a2fbb%3A0x123456789abcdef!2sMumbai!5e0!3m2!1sen!2sin!4v1694256789012!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-7">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>

        </div>
      </div>
      <div className="container">
        <h2 className="text-center mb-5">Contact & Address</h2>
        <div className="row g-4">

          {/* Office Address Card */}
          <div className="col-md-3">
            <div className="card h-100 text-center shadow-sm p-4 border-0">
              <FaMapMarkerAlt size={40} className="mb-3 text-danger" />
              <h5>Office Address</h5>
              <p>123 Legal Lane, Mumbai, India</p>
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="col-md-3">
            <div className="card h-100 text-center shadow-sm p-4 border-0">
              <FaWhatsapp size={40} className="mb-3 text-success" />
              <h5>WhatsApp</h5>
              <p>
                <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
                  +91 98765 43210
                </a>
              </p>
            </div>
          </div>

          {/* Phone Call Card */}
          <div className="col-md-3">
            <div className="card h-100 text-center shadow-sm p-4 border-0">
              <FaPhoneAlt size={40} className="mb-3 text-primary" />
              <h5>Call Us</h5>
              <p>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </p>
            </div>
          </div>

          {/* Email Card */}
          <div className="col-md-3">
            <div className="card h-100 text-center shadow-sm p-4 border-0">
              <FaEnvelope size={40} className="mb-3 text-warning" />
              <h5>Email</h5>
              <p>
                <a href="mailto:support@docunotary.com">support@docunotary.com</a>
              </p>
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
  
  export default Contact;
  