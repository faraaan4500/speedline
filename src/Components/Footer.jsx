
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">

      <Container>
        <Row className="gy-4">

        
         

          
          <Col md={2}>
            <h5>Quick Links</h5>
            <ul>
              <li>Home
                </li>
              <li>
                Products</li>
              <li>
               About Us</li>
              <li>
                </li>
            </ul>
          </Col>

          
          <Col md={3}>
            <h5>Our Services</h5>
            <ul>
              <li>Online Shopping</li>
              <li>Fast Delivery</li>
              <li>Secure Payments</li>
              <li>Customer Support</li>
            </ul>
          </Col>

          
          <Col md={3}>
            <h5>Contact Us</h5>
            <p>Email: support@speedine.in</p>
            <p>Phone: +91 98765 43210</p>
            <p>Location: Kerala, India</p>
          </Col>

        </Row>

       

    
       

      </Container>

    </footer>
  );
};

export default Footer;
