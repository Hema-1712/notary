import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaFilePdf, FaVideo, FaDownload } from 'react-icons/fa';
import { FaFileSignature, FaBalanceScale, FaBuilding, FaLaptop, FaUserShield, FaGavel } from 'react-icons/fa';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaCheckCircle } from 'react-icons/fa';
function Service() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  const criteria = [
    "Must be at least 18 years old.",
    "Valid government-issued ID (Aadhaar, Passport, Driving License).",
    "User must own the document or be authorized by the owner.",
    "Services applicable only within India.",
    "All information provided must be accurate and truthful."
  ];

  const resources = [
    {
      type: "Guide",
      title: "Step-by-Step Guide to Document Notarization",
      link: "#",
      icon: <FaFilePdf />
    },
    {
      type: "Template",
      title: "Rental Agreement Template",
      link: "#",
      icon: <FaDownload />
    },
    {
      type: "Video",
      title: "How to Notarize Documents Online",
      link: "#",
      icon: <FaVideo />
    },
    {
      type: "Guide",
      title: "Checklist for Property Document Verification",
      link: "#",
      icon: <FaFilePdf />
    },
  ]; 
const services = [
    { icon: <FaFileSignature />, title: "Document Notarization", desc: "Legally valid notarization of personal and business documents." },
    { icon: <FaBalanceScale />, title: "Affidavits & Agreements", desc: "Drafting and notarizing affidavits, contracts, and agreements." },
    { icon: <FaLaptop />, title: "Digital Notary Services", desc: "Online notarization with secure digital signature support." },
    { icon: <FaBuilding />, title: "Property & Business Documents", desc: "Verification and notarization for real estate and business papers." },
    { icon: <FaUserShield />, title: "Power of Attorney & Wills", desc: "Professional assistance with notarizing personal legal documents." },
    { icon: <FaGavel />, title: "Legal Consultation Support", desc: "Get connected with trusted legal professionals if required." }
  ];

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


  

    <section className="services-section py-5">
      <div className="container">
        <h2 className="text-center text-light mb-5">Our Services</h2>
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 shadow-sm p-4 text-center border-0">
                <div className="mb-3" style={{ fontSize: '2rem', color: '#0d6efd' }}>{service.icon}</div>
                <h5>{service.title}</h5>
                <p className="text-dark">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  


    <section className="resources-section py-5">
      <div className="container">
        <h2 className="text-center text-light mb-5">Resources</h2>
        <div className="row g-4">
          {resources.map((res, index) => (
            <div className="col-md-3" key={index}>
              <div className="card h-100 shadow-sm p-3 border-0 text-center">
                <div className="mb-3" style={{ fontSize: '2rem' }}>{res.icon}</div>
                <h6 className="card-title">{res.title}</h6>
                <p className="text-dark">{res.type}</p>
                <a href={res.link} className="btn btn-primary btn-sm">View</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  

 <section className="eligibility py-5">
        <div className="container">
        <h2 className="text-center text-light mb-5">Eligibility Criteria</h2>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <ul className="list-group list-group-flush">
              {criteria.map((item, index) => (
                <li key={index} className="list-group-item d-flex align-items-center">
                  <FaCheckCircle className="text-success me-3" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
                                <Link className="btn btn-success mt-5 mb-5" to="/pricess">ESTIMATE PRICE</Link>
          
        </div>
      </div>
    </section>
    <section className="py-5 ">
  <div className="container">
    <h2 className="text-center text-light mb-4">Request a Service</h2>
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
          <option value="">Select Service</option>
          <option>Notary</option>
          <option>Affidavit</option>
          <option>Property Papers</option>
          <option>GST Registration</option>
        </select>
      </div>
      <div className="col-12">
        <textarea className="form-control" rows="4" placeholder="Additional Details"></textarea>
      </div>
      <div className="col-12 text-center">
        <button type="submit" className="btn btn-success px-4">Submit Request</button>
      </div>
    </form>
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
  
  export default Service;
  