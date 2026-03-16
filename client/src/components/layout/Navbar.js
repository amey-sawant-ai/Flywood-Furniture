import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Menu,
  MenuItem,
  Avatar,
  Divider
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  Person, 
  Dashboard, 
  Inventory, 
  Logout,
  Store 
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { cartAPI } from '../../services/api';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);

  // Fetch cart count when user changes
  useEffect(() => {
    const fetchCartCount = async () => {
      if (user) {
        try {
          const response = await cartAPI.get();
          const count = response.data.cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;
          setCartCount(count);
        } catch (error) {
          console.error('Error fetching cart count:', error);
        }
      } else {
        setCartCount(0);
      }
    };

    fetchCartCount();
    
    // Set up interval to refresh cart count every 30 seconds
    const interval = setInterval(fetchCartCount, 30000);
    
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
    handleCloseMenu();
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleProfileClick = () => {
    navigate('/profile');
    handleCloseMenu();
  };

  const handleAdminClick = () => {
    navigate('/admin');
    handleCloseMenu();
  };

  const handleVendorClick = () => {
    navigate('/vendor');
    handleCloseMenu();
  };

  return (
    <AppBar position="static" color="primary" elevation={2}>
      <Toolbar>
        {/* Logo/Brand */}
        <Typography
          variant="h5"
          component={Link}
          to="/"
          sx={{
            textDecoration: 'none',
            color: 'inherit',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            mr: 4
          }}
        >
          🪑 Flywood Furniture
        </Typography>

        {/* Navigation Links */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
          <Button 
            color="inherit" 
            component={Link} 
            to="/"
            sx={{ fontWeight: 'medium' }}
          >
            Home
          </Button>
          <Button 
            color="inherit" 
            component={Link} 
            to="/products"
            sx={{ fontWeight: 'medium' }}
          >
            Products
          </Button>
          <Button 
            color="inherit" 
            component={Link} 
            to="/about"
            sx={{ fontWeight: 'medium' }}
          >
            About
          </Button>
          <Button 
            color="inherit" 
            component={Link} 
            to="/contact"
            sx={{ fontWeight: 'medium' }}
          >
            Contact
          </Button>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* User Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Cart Icon with Badge */}
          <IconButton 
            color="inherit" 
            component={Link} 
            to="/cart"
            size="large"
          >
            <Badge 
              badgeContent={cartCount} 
              color="secondary"
              sx={{
                '& .MuiBadge-badge': {
                  fontSize: '0.7rem',
                  height: '18px',
                  minWidth: '18px',
                }
              }}
            >
              <ShoppingCart />
            </Badge>
          </IconButton>

          {user ? (
            <>
              {/* User Menu */}
              <IconButton
                color="inherit"
                onClick={handleMenuOpen}
                size="large"
              >
                <Avatar 
                  sx={{ 
                    width: 32, 
                    height: 32, 
                    bgcolor: 'secondary.main',
                    fontSize: '0.8rem'
                  }}
                >
                  {user.username?.charAt(0).toUpperCase()}
                </Avatar>
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleCloseMenu}
                PaperProps={{
                  elevation: 3,
                  sx: {
                    mt: 1.5,
                    minWidth: 200,
                  }
                }}
              >
                {/* User Info */}
                <MenuItem disabled>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {user.username}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {user.email}
                    </Typography>
                    <Typography variant="caption" color="primary">
                      {user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}
                    </Typography>
                  </Box>
                </MenuItem>

                <Divider />

                {/* Common User Options */}
                <MenuItem onClick={handleProfileClick}>
                  <Person sx={{ mr: 2, fontSize: 20 }} />
                  Profile
                </MenuItem>

                {/* Admin Options */}
                {user.role === 'admin' && (
                  <>
                    <Divider />
                    <MenuItem onClick={handleAdminClick}>
                      <Dashboard sx={{ mr: 2, fontSize: 20 }} />
                      Admin Dashboard
                    </MenuItem>
                    <MenuItem onClick={handleVendorClick}>
                      <Store sx={{ mr: 2, fontSize: 20 }} />
                      Manage Vendors
                    </MenuItem>
                  </>
                )}

                {/* Vendor Options */}
                {user.role === 'vendor' && (
                  <>
                    <Divider />
                    <MenuItem onClick={handleVendorClick}>
                      <Inventory sx={{ mr: 2, fontSize: 20 }} />
                      My Products
                    </MenuItem>
                  </>
                )}

                <Divider />

                {/* Logout */}
                <MenuItem onClick={handleLogout}>
                  <Logout sx={{ mr: 2, fontSize: 20 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            /* Login/Register Buttons */
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button 
                color="inherit" 
                component={Link} 
                to="/login"
                variant="outlined"
                size="small"
                sx={{ 
                  borderColor: 'rgba(255,255,255,0.3)',
                  '&:hover': {
                    borderColor: 'rgba(255,255,255,0.5)',
                    backgroundColor: 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                Login
              </Button>
              <Button 
                color="secondary" 
                component={Link} 
                to="/register"
                variant="contained"
                size="small"
                sx={{ 
                  backgroundColor: 'white',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'grey.100'
                  }
                }}
              >
                Register
              </Button>
            </Box>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;