import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardMedia,
  Button,
  Chip,
  Rating,
  Divider,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
  IconButton,
  Breadcrumbs,
  Link,
  Stepper,
  Step,
  StepLabel,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Fab
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Share,
  LocalShipping,
  Spa,
  Security,
  Replay,
  Star,
  ChevronLeft,
  ChevronRight,
  Home,
  Store
} from '@mui/icons-material';
import { productAPI, cartAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addingToCart, setAddingToCart] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [tabValue, setTabValue] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError('');
      // Using direct fetch as fallback
      const response = await fetch(`http://localhost:5000/api/products/${id}`);
      if (!response.ok) throw new Error('Product not found');
      const data = await response.json();
      setProduct(data);
    } catch (err) {
      setError('Product not found');
      console.error('Error fetching product:', err);
      // Set fallback product for demo
      setProduct(getFallbackProduct());
    } finally {
      setLoading(false);
      setImageLoading(false);
    }
  };

  const getFallbackProduct = () => ({
    _id: id,
    name: "Modern Eco Sofa",
    price: 1299.99,
    comparePrice: 1499.99,
    category: "sofas",
    images: [
      { 
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop", 
        alt: "Modern eco sofa" 
      },
      { 
        url: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&h=600&fit=crop", 
        alt: "Modern eco sofa side view" 
      },
      { 
        url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop", 
        alt: "Modern eco sofa in living room" 
      }
    ],
    description: "Experience unparalleled comfort with our Modern Eco Sofa, crafted from sustainable materials and designed for both style and environmental consciousness. This premium sofa features organic cotton upholstery, FSC-certified wooden frame, and natural latex cushions that provide exceptional support while being completely biodegradable.",
    shortDescription: "Sustainable sofa made from organic materials with premium comfort",
    sustainability: { 
      ecoScore: 4.2,
      carbonFootprint: 15.5,
      isRecyclable: true,
      isBiodegradable: true,
      certifications: ["FSC", "GOTS", "GreenGuard"],
      materials: [
        { name: "FSC Certified Wood", percentage: 100, isSustainable: true },
        { name: "Organic Cotton", percentage: 100, isSustainable: true },
        { name: "Natural Latex", percentage: 100, isSustainable: true }
      ]
    },
    vendorName: "Eco Furniture Co.",
    stock: 5,
    materials: ["FSC Certified Wood", "Organic Cotton", "Natural Latex"],
    colors: ["Natural", "Charcoal", "Olive Green"],
    dimensions: {
      length: 220,
      width: 95,
      height: 85,
      weight: 75
    },
    features: [
      "100% Organic Materials",
      "Easy Assembly",
      "Stain Resistant",
      "Modular Design",
      "10-Year Warranty"
    ],
    tags: ["Eco-Friendly", "Best Seller", "Premium", "Organic"],
    ratings: {
      average: 4.8,
      count: 124
    },
    deliveryTime: "2-4 weeks",
    warranty: {
      hasWarranty: true,
      duration: 10,
      details: "10-year frame warranty, 2-year fabric warranty"
    }
  });

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setAddingToCart(true);
      // Using direct API call
      await fetch('http://localhost:5000/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          productId: product._id,
          quantity: 1
        })
      });
      
      alert('Product added to cart!');
    } catch (err) {
      setError('Failed to add product to cart');
      console.error('Error adding to cart:', err);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const nextImage = () => {
    setSelectedImage((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setSelectedImage((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress size={60} thickness={4} />
        <Typography variant="h6" sx={{ mt: 3, color: 'text.secondary' }}>
          Loading product details...
        </Typography>
      </Container>
    );
  }

  if (error && !product) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert 
          severity="error"
          sx={{ 
            borderRadius: 2,
            '& .MuiAlert-message': { fontWeight: 500 }
          }}
        >
          {error}
        </Alert>
        <Button 
          variant="contained" 
          sx={{ mt: 2 }}
          onClick={() => navigate('/products')}
        >
          Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ 
      background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)',
      minHeight: '100vh',
      py: 4
    }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 4 }}>
          <Link
            underline="hover"
            color="inherit"
            onClick={() => navigate('/')}
            sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Home sx={{ mr: 0.5 }} fontSize="small" />
            Home
          </Link>
          <Link
            underline="hover"
            color="inherit"
            onClick={() => navigate('/products')}
            sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Store sx={{ mr: 0.5 }} fontSize="small" />
            Products
          </Link>
          <Typography color="text.primary">{product.name}</Typography>
        </Breadcrumbs>

        <Grid container spacing={6}>
          {/* Product Images */}
          <Grid item xs={12} lg={6}>
            <Card sx={{ 
              position: 'relative', 
              overflow: 'hidden',
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
            }}>
              {imageLoading && (
                <Box sx={{ 
                  height: 500, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  bgcolor: '#f5f5f5'
                }}>
                  <CircularProgress />
                </Box>
              )}
              <CardMedia
                component="img"
                height="500"
                image={product.images?.[selectedImage]?.url || '/api/placeholder/600/500'}
                alt={product.name}
                sx={{ 
                  objectFit: 'cover',
                  display: imageLoading ? 'none' : 'block',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.02)'
                  }
                }}
                onLoad={() => setImageLoading(false)}
              />
              
              {/* Navigation Arrows */}
              {product.images && product.images.length > 1 && (
                <>
                  <IconButton
                    onClick={prevImage}
                    sx={{
                      position: 'absolute',
                      left: 16,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      '&:hover': { backgroundColor: 'white' }
                    }}
                  >
                    <ChevronLeft />
                  </IconButton>
                  <IconButton
                    onClick={nextImage}
                    sx={{
                      position: 'absolute',
                      right: 16,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      '&:hover': { backgroundColor: 'white' }
                    }}
                  >
                    <ChevronRight />
                  </IconButton>
                </>
              )}

              {/* Eco Badge */}
              {product.sustainability?.ecoScore >= 4 && (
                <Chip
                  icon={<Spa />}
                  label={`Eco Score ${product.sustainability.ecoScore}`}
                  color="success"
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    backgroundColor: 'rgba(76, 175, 80, 0.95)',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                />
              )}
            </Card>
            
            {/* Thumbnail Images */}
            {product.images && product.images.length > 1 && (
              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                mt: 3, 
                overflowX: 'auto',
                pb: 1,
                '&::-webkit-scrollbar': { height: 4 },
                '&::-webkit-scrollbar-thumb': { backgroundColor: 'grey.400', borderRadius: 2 }
              }}>
                {product.images.map((image, index) => (
                  <Card 
                    key={index}
                    sx={{ 
                      cursor: 'pointer', 
                      border: selectedImage === index ? 3 : 1,
                      borderColor: selectedImage === index ? 'primary.main' : 'grey.200',
                      borderRadius: 2,
                      minWidth: 80,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        borderColor: 'primary.main',
                        transform: 'scale(1.05)'
                      }
                    }}
                    onClick={() => setSelectedImage(index)}
                  >
                    <CardMedia
                      component="img"
                      height="80"
                      image={image.url}
                      alt={`${product.name} ${index + 1}`}
                      sx={{ objectFit: 'cover' }}
                    />
                  </Card>
                ))}
              </Box>
            )}
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} lg={6}>
            <Box sx={{ position: 'sticky', top: 100 }}>
              <Typography 
                variant="h2" 
                component="h1" 
                gutterBottom
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #2E7D32, #4CAF50)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent'
                }}
              >
                {product.name}
              </Typography>
              
              {/* Price Section */}
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Typography variant="h3" color="primary" fontWeight="bold">
                  ${product.price}
                </Typography>
                {product.comparePrice && product.comparePrice > product.price && (
                  <>
                    <Typography 
                      variant="h5" 
                      color="text.secondary" 
                      sx={{ textDecoration: 'line-through', ml: 2 }}
                    >
                      ${product.comparePrice}
                    </Typography>
                    <Chip 
                      label={`Save $${(product.comparePrice - product.price).toFixed(0)}`} 
                      color="error"
                      sx={{ ml: 2, fontWeight: 'bold' }}
                    />
                  </>
                )}
              </Box>

              {/* Rating */}
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Rating 
                  value={product.ratings?.average || 0} 
                  readOnly 
                  precision={0.1}
                  size="large"
                />
                <Typography variant="h6" color="text.secondary" sx={{ ml: 1 }}>
                  {product.ratings?.average || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                  ({product.ratings?.count || 0} reviews)
                </Typography>
              </Box>

              {/* Category & Tags */}
              <Box sx={{ mb: 3 }}>
                <Chip 
                  label={product.category} 
                  color="primary" 
                  variant="filled"
                  sx={{ mr: 1, mb: 1, fontWeight: 'bold' }}
                />
                {product.tags?.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>

              {/* Short Description */}
              <Typography variant="h6" color="text.secondary" paragraph>
                {product.shortDescription}
              </Typography>

              {/* Features List */}
              <List dense sx={{ mb: 3 }}>
                {product.features?.slice(0, 3).map((feature, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <Star color="primary" sx={{ fontSize: 16 }} />
                    </ListItemIcon>
                    <ListItemText primary={feature} />
                  </ListItem>
                ))}
              </List>

              {/* Stock Status */}
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                mb: 3,
                p: 2,
                borderRadius: 2,
                bgcolor: product.stock > 0 ? 'success.light' : 'error.light',
                color: product.stock > 0 ? 'success.dark' : 'error.dark'
              }}>
                <Typography variant="body1" fontWeight="bold">
                  {product.stock > 0 ? `✅ ${product.stock} in stock` : '❌ Out of stock'}
                </Typography>
                {product.deliveryTime && (
                  <Typography variant="body2" sx={{ ml: 2 }}>
                    🚚 {product.deliveryTime}
                  </Typography>
                )}
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCart />}
                  disabled={product.stock === 0 || addingToCart}
                  onClick={handleAddToCart}
                  sx={{ 
                    flex: 1,
                    py: 1.5,
                    borderRadius: 2,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    background: 'linear-gradient(45deg, #2E7D32, #4CAF50)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #1B5E20, #388E3C)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  {addingToCart ? 'Adding...' : 'Add to Cart'}
                </Button>
                <IconButton
                  size="large"
                  onClick={toggleFavorite}
                  sx={{
                    border: 2,
                    borderColor: 'grey.300',
                    borderRadius: 2,
                    bgcolor: isFavorite ? 'red.50' : 'transparent'
                  }}
                >
                  {isFavorite ? (
                    <Favorite sx={{ color: 'red' }} />
                  ) : (
                    <FavoriteBorder />
                  )}
                </IconButton>
                <IconButton
                  size="large"
                  sx={{ border: 2, borderColor: 'grey.300', borderRadius: 2 }}
                >
                  <Share />
                </IconButton>
              </Box>

              {/* Trust Badges */}
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Chip icon={<LocalShipping />} label="Free Shipping" variant="outlined" />
                <Chip icon={<Security />} label="Secure Payment" variant="outlined" />
                <Chip icon={<Replay />} label="30-Day Returns" variant="outlined" />
                {product.warranty?.hasWarranty && (
                  <Chip 
                    label={`${product.warranty.duration}-Year Warranty`} 
                    color="primary" 
                    variant="outlined" 
                  />
                )}
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Product Details Tabs */}
        <Paper sx={{ mt: 6, borderRadius: 3, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange}
            sx={{
              '& .MuiTab-root': { 
                fontWeight: 600,
                fontSize: '1rem',
                py: 2
              }
            }}
          >
            <Tab label="Description" />
            <Tab label="Specifications" />
            <Tab label="Sustainability" />
            <Tab label="Delivery & Returns" />
          </Tabs>

          <Divider />

          <Box sx={{ p: 4 }}>
            {tabValue === 0 && (
              <Box>
                <Typography variant="h5" gutterBottom color="primary">
                  Product Description
                </Typography>
                <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, fontSize: '1.1rem' }}>
                  {product.description}
                </Typography>
                
                {/* Features Grid */}
                {product.features && (
                  <Grid container spacing={2} sx={{ mt: 3 }}>
                    {product.features.map((feature, index) => (
                      <Grid item xs={12} sm={6} key={index}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Star color="primary" sx={{ mr: 1, fontSize: 20 }} />
                          <Typography variant="body1">{feature}</Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Box>
            )}

            {tabValue === 1 && (
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom color="primary">
                    Product Specifications
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText primary="Materials" secondary={product.materials?.join(', ')} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Colors" secondary={product.colors?.join(', ')} />
                    </ListItem>
                    {product.dimensions && (
                      <>
                        <ListItem>
                          <ListItemText 
                            primary="Dimensions" 
                            secondary={`${product.dimensions.length}cm × ${product.dimensions.width}cm × ${product.dimensions.height}cm`} 
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText primary="Weight" secondary={`${product.dimensions.weight}kg`} />
                        </ListItem>
                      </>
                    )}
                  </List>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom color="primary">
                    Care & Maintenance
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Wipe clean with a damp cloth<br/>
                    • Avoid direct sunlight<br/>
                    • Use mild soap for stains<br/>
                    • Regular dusting recommended
                  </Typography>
                </Grid>
              </Grid>
            )}

            {tabValue === 2 && product.sustainability && (
              <Box>
                <Typography variant="h5" gutterBottom color="primary">
                  Sustainability Impact
                </Typography>
                
                {/* Eco Score Card */}
                <Card sx={{ p: 3, mb: 3, bgcolor: 'success.light', color: 'success.dark' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Spa sx={{ fontSize: 32, mr: 2 }} />
                    <Box>
                      <Typography variant="h4" fontWeight="bold">
                        {product.sustainability.ecoScore}/5
                      </Typography>
                      <Typography variant="body1">
                        Excellent Eco Score
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2">
                    This product exceeds our sustainability standards and contributes positively to environmental conservation.
                  </Typography>
                </Card>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>
                      Environmental Impact
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemText 
                          primary="Carbon Footprint" 
                          secondary={`${product.sustainability.carbonFootprint || '15.5'}kg CO₂`} 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Recyclable" 
                          secondary={product.sustainability.isRecyclable ? 'Yes' : 'No'} 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Biodegradable" 
                          secondary={product.sustainability.isBiodegradable ? 'Yes' : 'No'} 
                        />
                      </ListItem>
                    </List>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>
                      Certifications & Materials
                    </Typography>
                    {product.sustainability.certifications && (
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" fontWeight="bold">
                          Certifications:
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                          {product.sustainability.certifications.map((cert, index) => (
                            <Chip key={index} label={cert} size="small" color="success" variant="outlined" />
                          ))}
                        </Box>
                      </Box>
                    )}
                    {product.sustainability.materials && (
                      <Box>
                        <Typography variant="body2" fontWeight="bold">
                          Sustainable Materials:
                        </Typography>
                        {product.sustainability.materials.map((material, index) => (
                          <Typography key={index} variant="body2" sx={{ mt: 0.5 }}>
                            • {material.name} ({material.percentage}%)
                          </Typography>
                        ))}
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </Box>
            )}

            {tabValue === 3 && (
              <Box>
                <Typography variant="h5" gutterBottom color="primary">
                  Delivery & Returns
                </Typography>
                
                <Stepper orientation="vertical" sx={{ mb: 4 }}>
                  <Step active>
                    <StepLabel>Order Placed</StepLabel>
                  </Step>
                  <Step active>
                    <StepLabel>Processing</StepLabel>
                  </Step>
                  <Step active>
                    <StepLabel>Quality Check</StepLabel>
                  </Step>
                  <Step>
                    <StepLabel>White Glove Delivery ({product.deliveryTime})</StepLabel>
                  </Step>
                  <Step>
                    <StepLabel>Setup & Installation</StepLabel>
                  </Step>
                </Stepper>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>
                      Delivery Information
                    </Typography>
                    <Typography variant="body2" paragraph>
                      • Professional white glove delivery service<br/>
                      • In-home setup and assembly included<br/>
                      • Packaging materials are 100% recyclable<br/>
                      • Delivery tracking available
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>
                      Return Policy
                    </Typography>
                    <Typography variant="body2" paragraph>
                      • 30-day hassle-free returns<br/>
                      • Free return shipping<br/>
                      • Full refund or exchange<br/>
                      • Items must be in original condition
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Box>
        </Paper>

        {/* Floating Action Button */}
        <Fab
          color="primary"
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000
          }}
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <ShoppingCart />
        </Fab>
      </Container>
    </Box>
  );
};

export default ProductDetail;