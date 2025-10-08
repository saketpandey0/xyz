import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const FooterContainer = styled.footer`
  background: #1f2937;
  color: white;
  padding: 3rem 0 1rem;
  margin-top: auto;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div``;

const SectionTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: white;
`;

const FooterLink = styled(Link)`
  display: block;
  color: #d1d5db;
  text-decoration: none;
  margin-bottom: 0.5rem;
  transition: color 0.2s;
  
  &:hover {
    color: #3b82f6;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #d1d5db;
  margin-bottom: 0.5rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  background: #374151;
  border-radius: 50%;
  color: #d1d5db;
  text-decoration: none;
  transition: all 0.2s;
  
  &:hover {
    background: #3b82f6;
    color: white;
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #374151;
  padding-top: 1rem;
  text-align: center;
  color: #9ca3af;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <Container>
        <FooterContent>
          <FooterSection>
            <SectionTitle>ThriftX</SectionTitle>
            <p style={{ color: '#d1d5db', marginBottom: '1rem' }}>
              India's premier sustainable fashion marketplace for buying and selling amazing pre-loved fashion pieces. 
              Discover unique styles and connect with a community of fashion lovers across India.
            </p>
            <SocialLinks>
              <SocialLink href="#" aria-label="Facebook">
                <Facebook size={20} />
              </SocialLink>
              <SocialLink href="#" aria-label="Twitter">
                <Twitter size={20} />
              </SocialLink>
              <SocialLink href="#" aria-label="Instagram">
                <Instagram size={20} />
              </SocialLink>
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Quick Links</SectionTitle>
            <FooterLink to="/search">Browse Products</FooterLink>
            <FooterLink to="/register">Sell on ThriftX</FooterLink>
            <FooterLink to="/about">About Us</FooterLink>
            <FooterLink to="/help">Help Center</FooterLink>
            <FooterLink to="/terms">Terms of Service</FooterLink>
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Fashion Categories</SectionTitle>
            <FooterLink to="/search?category=womens-clothing">Women's Clothing</FooterLink>
            <FooterLink to="/search?category=mens-clothing">Men's Clothing</FooterLink>
            <FooterLink to="/search?category=vintage">Vintage</FooterLink>
            <FooterLink to="/search?category=designer">Designer</FooterLink>
            <FooterLink to="/search?category=shoes">Shoes</FooterLink>
            <FooterLink to="/search?category=bags-accessories">Bags & Accessories</FooterLink>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Contact Info</SectionTitle>
            <ContactItem>
              <Mail size={16} />
              <span>support@thriftx.com</span>
            </ContactItem>
            <ContactItem>
              <Phone size={16} />
              <span>+91 (431) 250-3001</span>
            </ContactItem>
            <ContactItem>
              <MapPin size={16} />
              <span>NIT Tiruchirappalli, Tamil Nadu, India</span>
            </ContactItem>
          </FooterSection>
        </FooterContent>

        <FooterBottom>
          <p>&copy; 2024 ThriftX Marketplace. All rights reserved.</p>
        </FooterBottom>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
