import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { collection, getDocs, orderBy, limit, query } from 'firebase/firestore';
import { Sparkles, TrendingUp, Star, ArrowRight } from 'lucide-react';
import { db } from '../firebase/config';
import ProductCard from '../components/products/ProductCard';
import Hero from '../components/home/Hero';
import CategoryGrid from '../components/home/CategoryGrid';

const HomeContainer = styled.div`
  min-height: 100vh;
`;

const Section = styled.section`
  padding: 4rem 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.125rem;
  color: #6b7280;
  max-width: 600px;
  margin: 0 auto;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const ViewAllButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #2563eb;
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
  margin: 0 auto;
  
  &:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
  }
`;

const LoadingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const LoadingCard = styled.div`
  background: #f3f4f6;
  border-radius: 1rem;
  height: 300px;
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Fetch featured products (you could have a featured field in the future)
        const featuredQuery = query(
          collection(db, 'products'),
          orderBy('createdAt', 'desc'),
          limit(8)
        );
        const featuredSnapshot = await getDocs(featuredQuery);
        const featured = featuredSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // Fetch newest products
        const newQuery = query(
          collection(db, 'products'),
          orderBy('createdAt', 'desc'),
          limit(8)
        );
        const newSnapshot = await getDocs(newQuery);
        const newest = newSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setFeaturedProducts(featured);
        setNewProducts(newest);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <HomeContainer>
      <Hero />
      
      <Section>
        <Container>
          <CategoryGrid />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader>
            <SectionTitle>
              <Sparkles size={32} />
              Featured Products
            </SectionTitle>
            <SectionSubtitle>
              Discover amazing products handpicked by our community
            </SectionSubtitle>
          </SectionHeader>

          {loading ? (
            <LoadingGrid>
              {[...Array(8)].map((_, index) => (
                <LoadingCard key={index} />
              ))}
            </LoadingGrid>
          ) : (
            <>
              <ProductGrid>
                {featuredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ProductGrid>
              
              {featuredProducts.length > 0 && (
                <div style={{ textAlign: 'center' }}>
                  <ViewAllButton to="/search">
                    View All Products
                    <ArrowRight size={20} />
                  </ViewAllButton>
                </div>
              )}
            </>
          )}
        </Container>
      </Section>

      <Section style={{ background: '#f9fafb' }}>
        <Container>
          <SectionHeader>
            <SectionTitle>
              <TrendingUp size={32} />
              New Arrivals
            </SectionTitle>
            <SectionSubtitle>
              Fresh products just added to our marketplace
            </SectionSubtitle>
          </SectionHeader>

          {loading ? (
            <LoadingGrid>
              {[...Array(8)].map((_, index) => (
                <LoadingCard key={index} />
              ))}
            </LoadingGrid>
          ) : (
            <ProductGrid>
              {newProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ProductGrid>
          )}
        </Container>
      </Section>
    </HomeContainer>
  );
};

export default Home;
