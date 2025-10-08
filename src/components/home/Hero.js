import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Search, ShoppingBag, Users, Zap } from 'lucide-react';

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="0.5" fill="%23ffffff" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
    opacity: 0.1;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
  
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const HeroTitle = styled.h1`
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.5rem;
  margin-bottom: 3rem;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const CTAButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 4rem;
  flex-wrap: wrap;
`;

const PrimaryButton = styled(Link)`
  background: white;
  color: #2563eb;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-weight: 700;
  font-size: 1.125rem;
  text-decoration: none;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  }
`;

const SecondaryButton = styled(Link)`
  background: transparent;
  color: white;
  border: 2px solid white;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-weight: 700;
  font-size: 1.125rem;
  text-decoration: none;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: white;
    color: #2563eb;
    transform: translateY(-2px);
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const StatCard = styled.div`
  text-align: center;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  backdrop-filter: blur(10px);
`;

const StatIcon = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 4rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  margin-bottom: 1rem;
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  opacity: 0.9;
`;

const Hero = () => {
  return (
    <HeroSection>
      <Container>
        <HeroTitle>
          Sustainable Fashion That Doesn't Cost the Earth
        </HeroTitle>
        <HeroSubtitle>
          India's premier sustainable fashion marketplace. Discover amazing pre-loved fashion pieces, sell your closet treasures, and join the sustainable fashion revolution. 
          Where style meets sustainability - one outfit at a time.
        </HeroSubtitle>
        
        <CTAButtons>
          <PrimaryButton to="/search">
            <Search size={24} />
            Shop Fashion
          </PrimaryButton>
          <SecondaryButton to="/register">
            <ShoppingBag size={24} />
            Sell Your Style
          </SecondaryButton>
        </CTAButtons>

        <StatsGrid>
          <StatCard>
            <StatIcon>
              <ShoppingBag size={32} />
            </StatIcon>
            <StatNumber>15K+</StatNumber>
            <StatLabel>Fashion Items Listed</StatLabel>
          </StatCard>
          
          <StatCard>
            <StatIcon>
              <Users size={32} />
            </StatIcon>
            <StatNumber>8K+</StatNumber>
            <StatLabel>Fashion Lovers</StatLabel>
          </StatCard>
          
          <StatCard>
            <StatIcon>
              <Zap size={32} />
            </StatIcon>
            <StatNumber>95%</StatNumber>
            <StatLabel>Sustainable Impact</StatLabel>
          </StatCard>
        </StatsGrid>
      </Container>
    </HeroSection>
  );
};

export default Hero;
