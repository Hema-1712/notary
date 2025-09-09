import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/b1.jpg';
import image2 from '../assets/images/b2.jpg';
import image3 from '../assets/images/b3.jpg';

function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
    const blogPosts = [
    {
      id: 1,
      title: "Understanding Notary Services in India",
      date: "Sep 9, 2025",
      excerpt: "Learn about the importance of notary services, how to notarize your documents, and tips for legal safety.",
      image: image1
    },
    {
      id: 2,
      title: "Top 5 Legal Documents You Should Not Ignore",
      date: "Aug 20, 2025",
      excerpt: "A complete guide to essential legal documents, their purpose, and how to manage them securely.",
      image: image2
    },
    {
      id: 3,
      title: "How to Verify Documents Online",
      date: "Jul 15, 2025",
      excerpt: "Step-by-step guide to online document verification, ensuring authenticity and trust.",
      image: image3}
  ];
const recentPosts = [
    { title: "Top 5 Legal Documents You Must Keep Safe", date: "Sep 1, 2025" },
    { title: "How to Notarize Your Will Online", date: "Aug 25, 2025" },
    { title: "Understanding Digital Signatures and eNotarization", date: "Aug 10, 2025" },
    { title: "Step-by-Step Guide to Document Verification", date: "Jul 28, 2025" },
    { title: "Common Mistakes While Notarizing Legal Documents", date: "Jul 15, 2025" },
  ];

  const categories = ["Notary Tips", "Legal Guidance", "Document Management", "Updates & News", "Case Studies"];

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

    <section className="blog-section py-5">
      <div className="container">
        <h2 className="text-center text-light mb-5">Our Blog</h2>
        <div className="row g-4">
          {blogPosts.map((post) => (
            <div className="col-md-4" key={post.id}>
              <div className="card h-100 shadow-sm border-0">
                <img src={post.image} className="card-img-top" alt={post.title} />
                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="text-muted small">{post.date}</p>
                  <p className="card-text">{post.excerpt}</p>
                  <a href="#" className="btn btn-primary btn-sm">Read More</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  

  
      <div className="container mt-5 mb-5">
        <h2 className="text-center text-light mb-5">Explore More Blogs</h2>
        <div className="row">

          {/* Categories */}
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm p-3 border-0">
              <h5 className="mb-3">Categories</h5>
              <ul className="list-group list-group-flush">
                {categories.map((cat, index) => (
                  <li key={index} className="list-group-item">{cat}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recent Posts */}
          <div className="col-md-8">
            <div className="card h-100 shadow-sm p-3 border-0">
              <h5 className="mb-3">Recent Posts</h5>
              <ul className="list-group list-group-flush">
                {recentPosts.map((post, index) => (
                  <li key={index} className="list-group-item d-flex justify-content-between">
                    {post.title}
                    <span className="text-muted small">{post.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>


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
  
  export default Blog;
  