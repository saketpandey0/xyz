import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Search, ShoppingCart, User, Menu, X, Store, Package, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';

const HeaderContainer = styled.header`
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 700;
  color: #2563eb;
  text-decoration: none;
  
  &:hover {
    color: #1d4ed8;
  }
`;

const SearchContainer = styled.div`
  flex: 1;
  max-width: 500px;
  margin: 0 2rem;
  position: relative;
  
  @media (max-width: 768px) {
    display: ${props => props.mobileSearchOpen ? 'block' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    padding: 1rem;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;

const SearchIcon = styled(Search)`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  width: 1.25rem;
  height: 1.25rem;
`;

const NavItems = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  @media (max-width: 768px) {
    display: ${props => props.mobileMenuOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 1rem;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    min-width: 200px;
  }
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  color: #374151;
  text-decoration: none;
  border-radius: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    background: #f3f4f6;
    color: #2563eb;
  }
`;

const CartButton = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  color: #374151;
  text-decoration: none;
  border-radius: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    background: #f3f4f6;
    color: #2563eb;
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -0.25rem;
  right: 0.25rem;
  background: #ef4444;
  color: white;
  border-radius: 50%;
  width: 1.25rem;
  height: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
`;

const MobileButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    background: #f3f4f6;
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  min-width: 200px;
  z-index: 1000;
  display: ${props => props.isOpen ? 'block' : 'none'};
`;

const DropdownItem = styled(Link)`
  display: block;
  padding: 0.75rem 1rem;
  color: #374151;
  text-decoration: none;
  transition: all 0.2s;
  
  &:hover {
    background: #f3f4f6;
  }
  
  &:first-child {
    border-radius: 0.5rem 0.5rem 0 0;
  }
  
  &:last-child {
    border-radius: 0 0 0.5rem 0.5rem;
  }
`;

const LogoutButton = styled.button`
  width: 100%;
  text-align: left;
  padding: 0.75rem 1rem;
  background: none;
  border: none;
  cursor: pointer;
  color: #ef4444;
  transition: all 0.2s;
  border-radius: 0 0 0.5rem 0.5rem;
  
  &:hover {
    background: #fef2f2;
  }
`;

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { currentUser, userProfile, logout, isSuperAdmin } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileSearchOpen(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUserMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">ThriftX</Logo>
        
        <SearchContainer mobileSearchOpen={mobileSearchOpen}>
          <form onSubmit={handleSearch}>
            <SearchIcon />
            <SearchInput
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </SearchContainer>

        <NavItems mobileMenuOpen={mobileMenuOpen}>
          {currentUser ? (
            <>
              {userProfile?.role === 'seller' && (
                <NavLink to="/seller/dashboard">
                  <Store size={20} />
                  Dashboard
                </NavLink>
              )}
              {isSuperAdmin(currentUser) && (
                <NavLink to="/admin/super">
                  <Shield size={20} />
                  Super Admin
                </NavLink>
              )}
              <CartButton to="/cart">
                <ShoppingCart size={20} />
                Cart
                {getItemCount() > 0 && <CartBadge>{getItemCount()}</CartBadge>}
              </CartButton>
              <UserMenu>
                <UserButton onClick={() => setUserMenuOpen(!userMenuOpen)}>
                  <User size={20} />
                  {userProfile?.name || currentUser.displayName}
                </UserButton>
                <DropdownMenu isOpen={userMenuOpen}>
                  <DropdownItem to="/profile">Profile</DropdownItem>
                  <DropdownItem to="/orders">
                    <Package size={16} style={{ marginRight: '0.5rem' }} />
                    Orders
                  </DropdownItem>
                  {userProfile?.role === 'seller' && (
                    <DropdownItem to="/seller/products">My Products</DropdownItem>
                  )}
                  {isSuperAdmin(currentUser) && (
                    <DropdownItem to="/admin/super">
                      <Shield size={16} style={{ marginRight: '0.5rem' }} />
                      Super Admin
                    </DropdownItem>
                  )}
                  <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
                </DropdownMenu>
              </UserMenu>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </NavItems>

        <MobileButton onClick={() => setMobileSearchOpen(!mobileSearchOpen)}>
          <Search size={20} />
        </MobileButton>
        
        <MobileButton onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </MobileButton>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
