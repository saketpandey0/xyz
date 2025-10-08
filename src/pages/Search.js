import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  getDocs,
  limit,
  startAfter
} from 'firebase/firestore';
import { Search as SearchIcon, Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import { db } from '../firebase/config';
import ProductCard from '../components/products/ProductCard';
import { CATEGORIES } from '../utils/constants';

const SearchContainer = styled.div`
  min-height: 100vh;
  background: #f9fafb;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const SearchHeader = styled.div`
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
`;

const SearchForm = styled.form`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const SearchInputWrapper = styled.div`
  position: relative;
  flex: 1;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.75rem;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;

const SearchInputIcon = styled(SearchIcon)`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  width: 1.25rem;
  height: 1.25rem;
`;

const FilterRow = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  background: white;
  font-size: 0.875rem;
  
  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: ${props => props.active ? '#2563eb' : 'white'};
  color: ${props => props.active ? 'white' : '#374151'};
  border: 2px solid ${props => props.active ? '#2563eb' : '#e5e7eb'};
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.2s;
  
  &:hover {
    border-color: #2563eb;
    color: ${props => props.active ? 'white' : '#2563eb'};
  }
`;

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
`;

const ResultsInfo = styled.div`
  font-size: 1.125rem;
  color: #374151;
`;

const ViewToggle = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ViewButton = styled.button`
  padding: 0.5rem;
  background: ${props => props.active ? '#2563eb' : 'white'};
  color: ${props => props.active ? 'white' : '#6b7280'};
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  cursor: pointer;
  
  &:hover {
    border-color: #2563eb;
  }
  
  &:first-child {
    border-radius: 0.5rem 0 0 0.5rem;
  }
  
  &:last-child {
    border-radius: 0 0.5rem 0.5rem 0;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: ${props => props.viewMode === 'grid' 
    ? 'repeat(auto-fill, minmax(280px, 1fr))' 
    : '1fr'};
  gap: 2rem;
`;

const LoadingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const LoadingCard = styled.div`
  background: white;
  border-radius: 1rem;
  height: 400px;
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;

const NoResults = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 1rem;
  
  h3 {
    font-size: 1.5rem;
    color: #374151;
    margin-bottom: 1rem;
  }
  
  p {
    color: #6b7280;
    font-size: 1.125rem;
  }
`;

const LoadMoreButton = styled.button`
  width: 100%;
  padding: 1rem 2rem;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 2rem;
  transition: all 0.2s;
  
  &:hover {
    background: #1d4ed8;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [lastDoc, setLastDoc] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  
  const searchQuery = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const sortBy = searchParams.get('sort') || 'newest';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const [searchInput, setSearchInput] = useState(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState(category);
  const [selectedSort, setSelectedSort] = useState(sortBy);



  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'name', label: 'Name A-Z' }
  ];

  const buildQuery = (isLoadMore = false) => {
    let q = collection(db, 'products');
    const constraints = [];

    // Add search filter
    if (searchQuery) {
      // Note: This is a simple search. For production, consider using Algolia or similar
      constraints.push(where('name', '>=', searchQuery));
      constraints.push(where('name', '<=', searchQuery + '\uf8ff'));
    }

    // Add category filter
    if (category) {
      constraints.push(where('category', '==', category));
    }

    // Add price filters
    if (minPrice) {
      constraints.push(where('price', '>=', parseFloat(minPrice)));
    }
    if (maxPrice) {
      constraints.push(where('price', '<=', parseFloat(maxPrice)));
    }

    // Add sorting
    switch (sortBy) {
      case 'price-low':
        constraints.push(orderBy('price', 'asc'));
        break;
      case 'price-high':
        constraints.push(orderBy('price', 'desc'));
        break;
      case 'name':
        constraints.push(orderBy('name', 'asc'));
        break;
      default:
        constraints.push(orderBy('createdAt', 'desc'));
    }

    // Add pagination
    constraints.push(limit(12));
    if (isLoadMore && lastDoc) {
      constraints.push(startAfter(lastDoc));
    }

    return query(q, ...constraints);
  };

  const fetchProducts = async (isLoadMore = false) => {
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setProducts([]);
      setLastDoc(null);
      setHasMore(true);
    }

    try {
      const q = buildQuery(isLoadMore);
      const snapshot = await getDocs(q);
      const newProducts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      if (isLoadMore) {
        setProducts(prev => [...prev, ...newProducts]);
      } else {
        setProducts(newProducts);
      }

      // Set pagination state
      if (snapshot.docs.length > 0) {
        setLastDoc(snapshot.docs[snapshot.docs.length - 1]);
        setHasMore(snapshot.docs.length === 12);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, category, sortBy, minPrice, maxPrice]);

  const handleSearch = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    
    if (searchInput.trim()) {
      newParams.set('q', searchInput.trim());
    } else {
      newParams.delete('q');
    }
    
    setSearchParams(newParams);
  };

  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    
    setSearchParams(newParams);
  };

  return (
    <SearchContainer>
      <Container>
        <SearchHeader>
          <SearchForm onSubmit={handleSearch}>
            <SearchInputWrapper>
              <SearchInputIcon />
              <SearchInput
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </SearchInputWrapper>
          </SearchForm>

          <FilterRow>
            <Select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                handleFilterChange('category', e.target.value);
              }}
            >
                              {CATEGORIES.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
            </Select>

            <Select
              value={selectedSort}
              onChange={(e) => {
                setSelectedSort(e.target.value);
                handleFilterChange('sort', e.target.value);
              }}
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </FilterRow>
        </SearchHeader>

        <ResultsHeader>
          <ResultsInfo>
            {loading ? 'Searching...' : `${products.length} products found`}
            {searchQuery && ` for "${searchQuery}"`}
          </ResultsInfo>
          
          <ViewToggle>
            <ViewButton
              active={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              <Grid size={20} />
            </ViewButton>
            <ViewButton
              active={viewMode === 'list'}
              onClick={() => setViewMode('list')}
            >
              <List size={20} />
            </ViewButton>
          </ViewToggle>
        </ResultsHeader>

        {loading ? (
          <LoadingGrid>
            {[...Array(12)].map((_, index) => (
              <LoadingCard key={index} />
            ))}
          </LoadingGrid>
        ) : products.length > 0 ? (
          <>
            <ProductGrid viewMode={viewMode}>
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ProductGrid>
            
            {hasMore && (
              <LoadMoreButton
                onClick={() => fetchProducts(true)}
                disabled={loadingMore}
              >
                {loadingMore ? 'Loading...' : 'Load More Products'}
              </LoadMoreButton>
            )}
          </>
        ) : (
          <NoResults>
            <h3>No products found</h3>
            <p>Try adjusting your search criteria or browse our categories</p>
          </NoResults>
        )}
      </Container>
    </SearchContainer>
  );
};

export default Search;
