import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
  CircularProgress,
  Alert,
  Chip,
  Rating
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LocalShipping, Spa, Nature } from '@mui/icons-material';

const Home = () => {
  const { user } = useAuth();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Enhanced fallback products
  const getFallbackProducts = () => {
    return [
      {
        _id: '1',
        name: "Modern Eco Sofa",
        price: 1299.99,
        comparePrice: 1499.99,
        images: [{ 
          url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop", 
          alt: "Modern eco sofa" 
        }],
        shortDescription: "Sustainable sofa made from organic materials with premium comfort",
        description: "Experience unparalleled comfort with our Modern Eco Sofa, crafted from sustainable materials and designed for both style and environmental consciousness.",
        sustainability: { 
          ecoScore: 4.2,
          carbonFootprint: 15.5
        },
        vendorName: "Eco Furniture Co.",
        stock: 5,
        isFeatured: true,
        tags: ["Eco-Friendly", "Best Seller"],
        rating: 4.8,
        reviewCount: 124,
        deliveryTime: "2-4 weeks",
        materials: ["Organic Cotton", "FSC Certified Wood"]
      },
      {
        _id: '2', 
        name: "Organic Lounge Chair",
        price: 599.99,
        comparePrice: 699.99,
        images: [{ 
          url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400&h=300&fit=crop", 
          alt: "Organic lounge chair" 
        }],
        shortDescription: "Ergonomic lounge chair made with certified organic materials",
        description: "Designed for ultimate relaxation, this ergonomic lounge chair combines sustainable materials with modern aesthetics.",
        sustainability: { 
          ecoScore: 4.0,
          carbonFootprint: 8.2
        },
        vendorName: "Eco Furniture Co.",
        stock: 8,
        isFeatured: true,
        tags: ["Organic", "Ergonomic"],
        rating: 4.5,
        reviewCount: 89,
        deliveryTime: "1-2 weeks",
        materials: ["Organic Cotton", "Natural Latex"]
      },
      {
        _id: '3',
        name: "Sustainable Coffee Table", 
        price: 349.99,
        images: [{ 
          url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop", 
          alt: "Sustainable coffee table" 
        }],
        shortDescription: "Handcrafted coffee table from sustainable bamboo sources",
        description: "This elegant coffee table showcases the beauty of sustainable bamboo while providing functional storage space.",
        sustainability: { 
          ecoScore: 4.5,
          carbonFootprint: 6.8
        },
        vendorName: "Sustainable Living",
        stock: 12,
        isFeatured: false,
        tags: ["Bamboo", "Handcrafted"],
        rating: 4.7,
        reviewCount: 67,
        deliveryTime: "3-5 weeks",
        materials: ["Bamboo", "Recycled Glass"]
      }
    ];
  };

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError('');
        
        console.log('🔄 Fetching featured products...');
        
        // Use direct fetch with timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const response = await fetch('http://localhost:5000/api/products', {
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('📦 Products data:', data);
        
        if (data.products && Array.isArray(data.products) && data.products.length > 0) {
          console.log(`✅ Loaded ${data.products.length} products`);
          // Take first 3 featured products or first 3 products
          const featured = data.products
            .filter(p => p.isFeatured)
            .slice(0, 3);
          setFeaturedProducts(featured.length > 0 ? featured : data.products.slice(0, 3));
        } else if (Array.isArray(data) && data.length > 0) {
          console.log(`✅ Loaded ${data.length} products (array format)`);
          setFeaturedProducts(data.slice(0, 3));
        } else {
          throw new Error('No products available');
        }
        
      } catch (err) {
        console.error('❌ Failed to load products:', err);
        if (err.name === 'AbortError') {
          setError('Connection timeout - Showing demo products');
        } else {
          setError('Showing demo products');
        }
        setFeaturedProducts(getFallbackProducts());
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <Box sx={{ 
      background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)', 
      minHeight: '100vh',
      overflow: 'hidden'
    }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
          position: 'relative'
        }}
      >
        <Container maxWidth="lg">
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            fontWeight="bold"
            sx={{ 
              fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.5rem' },
              textShadow: '0 2px 4px rgba(0,0,0,0.3)',
              lineHeight: 1.2,
              mb: 3
            }}
          >
            Welcome to Flywood Furniture
          </Typography>
          <Typography 
            variant="h5" 
            component="p" 
            gutterBottom 
            sx={{ 
              mb: 4,
              fontSize: { xs: '1.1rem', md: '1.4rem' },
              opacity: 0.9,
              lineHeight: 1.4,
              maxWidth: '800px',
              mx: 'auto'
            }}
          >
            Discover sustainable, beautifully crafted furniture for your home
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            mt: 4
          }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              component={Link}
              to="/products"
              sx={{ 
                px: { xs: 3, md: 4 },
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                borderRadius: 2,
                minWidth: '140px'
              }}
            >
              Shop Now
            </Button>
            
            {!user && (
              <Button
                variant="outlined"
                color="inherit"
                size="large"
                component={Link}
                to="/register"
                sx={{ 
                  px: { xs: 3, md: 4 },
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: 2,
                  borderWidth: 2,
                  minWidth: '180px'
                }}
              >
                Create Account
              </Button>
            )}
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h3" 
            component="h2" 
            gutterBottom
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #2E7D32, #4CAF50)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              mb: 2,
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            Why Choose Flywood?
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ 
              mb: 6, 
              maxWidth: '600px', 
              mx: 'auto',
              lineHeight: 1.6
            }}
          >
            We combine sustainability with exceptional craftsmanship to create furniture that's good for your home and the planet
          </Typography>
        </Box>
        
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ 
              textAlign: 'center', 
              p: 4,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <Box sx={{ 
                backgroundColor: 'success.light', 
                color: 'white', 
                borderRadius: '50%', 
                width: 80, 
                height: 80, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 3
              }}>
                <Nature sx={{ fontSize: 40 }} />
              </Box>
              <Typography variant="h5" gutterBottom fontWeight="600" sx={{ mb: 2 }}>
                Sustainable Materials
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Eco-friendly materials and responsible manufacturing processes that reduce environmental impact
              </Typography>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ 
              textAlign: 'center', 
              p: 4,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <Box sx={{ 
                backgroundColor: 'primary.light', 
                color: 'white', 
                borderRadius: '50%', 
                width: 80, 
                height: 80, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 3
              }}>
                <Spa sx={{ fontSize: 40 }} />
              </Box>
              <Typography variant="h5" gutterBottom fontWeight="600" sx={{ mb: 2 }}>
                Quality Craftsmanship
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Handcrafted by skilled artisans with attention to detail and lasting durability
              </Typography>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ 
              textAlign: 'center', 
              p: 4,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <Box sx={{ 
                backgroundColor: 'info.light', 
                color: 'white', 
                borderRadius: '50%', 
                width: 80, 
                height: 80, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 3
              }}>
                <LocalShipping sx={{ fontSize: 40 }} />
              </Box>
              <Typography variant="h5" gutterBottom fontWeight="600" sx={{ mb: 2 }}>
                White Glove Delivery
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Professional delivery and setup right in your home with eco-friendly packaging
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Featured Products Section */}
      <Container maxWidth="xl" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h3" 
            component="h2" 
            gutterBottom
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #2E7D32, #4CAF50)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            Featured Products
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary"
            sx={{ 
              maxWidth: '600px', 
              mx: 'auto',
              lineHeight: 1.6
            }}
          >
            Discover our handpicked selection of sustainable furniture pieces
          </Typography>
        </Box>

        {error && (
          <Alert 
            severity="info" 
            sx={{ 
              mb: 4, 
              borderRadius: 2,
              maxWidth: '600px',
              mx: 'auto'
            }}
          >
            {error}
          </Alert>
        )}

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" py={8}>
            <CircularProgress size={60} />
            <Typography variant="h6" sx={{ ml: 2, color: 'text.secondary' }}>
              Loading featured products...
            </Typography>
          </Box>
        ) : (
          <>
            <Grid container spacing={4} justifyContent="center">
              {featuredProducts.map((product) => (
                <Grid item xs={12} sm={6} md={4} lg={4} key={product._id || product.id}>
                  <Card sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    borderRadius: 2,
                    boxShadow: 2,
                    '&:hover': {
                      boxShadow: 6
                    }
                  }}>
                    {/* Product Image */}
                    <Box sx={{ position: 'relative' }}>
                      <CardMedia
                        component="img"
                        height="240"
                        image={product.images?.[0]?.url || '/api/placeholder/400/240'}
                        alt={product.images?.[0]?.alt || product.name}
                        sx={{ 
                          objectFit: 'cover'
                        }}
                      />
                      
                      {/* Eco Badge */}
                      {product.sustainability?.ecoScore && (
                        <Chip
                          icon={<Spa />}
                          label={`Eco ${product.sustainability.ecoScore}`}
                          color="success"
                          sx={{
                            position: 'absolute',
                            top: 12,
                            left: 12,
                            fontWeight: 'bold'
                          }}
                        />
                      )}
                      
                      {/* Featured Badge */}
                      {product.isFeatured && (
                        <Chip
                          label="Featured"
                          color="secondary"
                          sx={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            fontWeight: 'bold'
                          }}
                        />
                      )}
                    </Box>

                    <CardContent sx={{ 
                      flexGrow: 1, 
                      p: 3, 
                      display: 'flex', 
                      flexDirection: 'column',
                      gap: 2 
                    }}>
                      {/* Product Name */}
                      <Typography variant="h6" sx={{ fontWeight: 600, minHeight: '64px' }}>
                        {product.name}
                      </Typography>

                      {/* Rating */}
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Rating value={product.rating || 4.5} size="small" readOnly />
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                          ({product.reviewCount || 0})
                        </Typography>
                      </Box>

                      {/* Description */}
                      <Typography 
                        variant="body2" 
                        color="text.secondary" 
                        sx={{ 
                          flexGrow: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          lineHeight: 1.5
                        }}
                      >
                        {product.shortDescription}
                      </Typography>

                      {/* Price */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h6" color="primary" fontWeight="bold">
                          ${product.price}
                        </Typography>
                        {product.comparePrice && product.comparePrice > product.price && (
                          <Typography 
                            variant="body2" 
                            color="text.secondary" 
                            sx={{ textDecoration: 'line-through' }}
                          >
                            ${product.comparePrice}
                          </Typography>
                        )}
                      </Box>

                      {/* Vendor & Delivery */}
                      <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center'
                      }}>
                        <Typography variant="caption" color="text.secondary">
                          By {product.vendorName}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <LocalShipping sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {product.deliveryTime}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Action Button */}
                      <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        component={Link}
                        to={`/products/${product._id || product.id}`}
                        sx={{
                          mt: 1
                        }}
                      >
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* View All Products Button */}
            <Box textAlign="center" sx={{ mt: 6 }}>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                to="/products"
                sx={{ 
                  px: 6,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600
                }}
              >
                View All Products
              </Button>
            </Box>
          </>
        )}
      </Container>
    </Box>
  );
};

export default Home;