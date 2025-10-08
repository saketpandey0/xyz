import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { formatPrice } from '../../utils/formatters';

const Card = styled.div`
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  border: 1px solid #e5e7eb;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
  
  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  font-size: 0.875rem;
`;

const FavoriteButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: white;
    transform: scale(1.1);
  }
`;

const Content = styled.div`
  padding: 1.5rem;
`;

const ProductTitle = styled(Link)`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  text-decoration: none;
  display: block;
  margin-bottom: 0.5rem;
  line-height: 1.4;
  
  &:hover {
    color: #2563eb;
  }
`;

const ProductDescription = styled.p`
  color: #6b7280;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const PriceSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const Price = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #059669;
`;

const OriginalPrice = styled.span`
  font-size: 1rem;
  color: #9ca3af;
  text-decoration: line-through;
  margin-left: 0.5rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: #fbbf24;
`;

const RatingText = styled.span`
  color: #6b7280;
  font-size: 0.875rem;
  margin-left: 0.25rem;
`;

const ActionSection = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const AddToCartButton = styled.button`
  flex: 1;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    background: #1d4ed8;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

const SellerInfo = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
`;

const ProductCard = ({ product }) => {
  const { currentUser } = useAuth();
  const { addToCart, loading } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };



  const isOwnProduct = currentUser && product.sellerId === currentUser.uid;

  return (
    <Card>
      <ImageContainer>
        {product.images && product.images.length > 0 ? (
          <ProductImage 
            src={product.images[0]} 
            alt={product.name}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <ImagePlaceholder style={{ display: product.images && product.images.length > 0 ? 'none' : 'flex' }}>
          No Image Available
        </ImagePlaceholder>
        
        <FavoriteButton>
          <Heart size={18} />
        </FavoriteButton>
      </ImageContainer>

      <Content>
        <SellerInfo>
          Sold by {product.sellerName || 'Unknown Seller'}
        </SellerInfo>
        
        <ProductTitle to={`/product/${product.id}`}>
          {product.name}
        </ProductTitle>
        
        <ProductDescription>
          {product.description}
        </ProductDescription>

        <PriceSection>
          <Price>
            {formatPrice(product.price)}
            {product.originalPrice && product.originalPrice > product.price && (
              <OriginalPrice>
                {formatPrice(product.originalPrice)}
              </OriginalPrice>
            )}
          </Price>
          
          {product.rating && (
            <Rating>
              <Star size={16} fill="currentColor" />
              <span>{product.rating.toFixed(1)}</span>
              <RatingText>({product.reviewCount || 0})</RatingText>
            </Rating>
          )}
        </PriceSection>

        <ActionSection>
          {!isOwnProduct && currentUser && (
            <AddToCartButton 
              onClick={handleAddToCart}
              disabled={loading || product.stock === 0}
            >
              <ShoppingCart size={18} />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </AddToCartButton>
          )}
          
          {isOwnProduct && (
            <AddToCartButton as={Link} to={`/seller/products/edit/${product.id}`}>
              Edit Product
            </AddToCartButton>
          )}
          
          {!currentUser && (
            <AddToCartButton as={Link} to="/login">
              <ShoppingCart size={18} />
              Login to Buy
            </AddToCartButton>
          )}
        </ActionSection>
      </Content>
    </Card>
  );
};

export default ProductCard;
