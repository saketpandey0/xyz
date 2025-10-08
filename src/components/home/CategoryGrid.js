import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { 
  Shirt, 
  Crown, 
  Zap, 
  ShoppingBag, 
  Heart, 
  Star, 
  Sparkles,
  Gift,
  Gem,
  Palette,
  Scissors,
  Camera
} from 'lucide-react';

const GridContainer = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const GridTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
`;

const GridSubtitle = styled.p`
  font-size: 1.125rem;
  color: #6b7280;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const CategoryCard = styled(Link)`
  background: white;
  border-radius: 1rem;
  padding: 2rem 1rem;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    border-color: #2563eb;
  }
`;

const CategoryIcon = styled.div`
  width: 4rem;
  height: 4rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const CategoryName = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
`;

const CategoryCount = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
`;

const categories = [
  {
    name: "Women's Clothing",
    icon: Shirt,
    count: '2,400+ items',
    path: '/search?category=womens-clothing'
  },
  {
    name: "Men's Clothing",
    icon: Zap,
    count: '1,800+ items',
    path: '/search?category=mens-clothing'
  },
  {
    name: 'Dresses',
    icon: Crown,
    count: '900+ items',
    path: '/search?category=dresses'
  },
  {
    name: 'Shoes',
    icon: Star,
    count: '1,200+ items',
    path: '/search?category=shoes'
  },
  {
    name: 'Bags & Accessories',
    icon: ShoppingBag,
    count: '800+ items',
    path: '/search?category=bags-accessories'
  },
  {
    name: 'Jewelry',
    icon: Gem,
    count: '600+ items',
    path: '/search?category=jewelry'
  },
  {
    name: 'Jackets & Coats',
    icon: Gift,
    count: '500+ items',
    path: '/search?category=jackets-coats'
  },
  {
    name: 'Vintage',
    icon: Camera,
    count: '750+ items',
    path: '/search?category=vintage'
  },
  {
    name: 'Designer',
    icon: Sparkles,
    count: '400+ items',
    path: '/search?category=designer'
  },
  {
    name: 'Tops & Blouses',
    icon: Heart,
    count: '1,100+ items',
    path: '/search?category=tops-blouses'
  },
  {
    name: 'Pants & Jeans',
    icon: Scissors,
    count: '950+ items',
    path: '/search?category=pants-jeans'
  },
  {
    name: 'Skirts & Shorts',
    icon: Palette,
    count: '650+ items',
    path: '/search?category=skirts-shorts'
  }
];

const CategoryGrid = () => {
  return (
    <GridContainer>
      <GridTitle>Shop by Fashion Category</GridTitle>
      <GridSubtitle>
        Discover amazing pre-loved fashion pieces across all your favorite styles
      </GridSubtitle>
      
      <CategoriesGrid>
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <CategoryCard key={category.name} to={category.path}>
              <CategoryIcon>
                <IconComponent size={32} />
              </CategoryIcon>
              <div>
                <CategoryName>{category.name}</CategoryName>
                <CategoryCount>{category.count}</CategoryCount>
              </div>
            </CategoryCard>
          );
        })}
      </CategoriesGrid>
    </GridContainer>
  );
};

export default CategoryGrid;
