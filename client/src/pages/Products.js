import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
  Pagination,
  Chip,
  IconButton,
  useTheme,
  useMediaQuery,
  Rating,
  Fab,
  Badge
} from '@mui/material';
import {
  Search,
  FilterList,
  Favorite,
  FavoriteBorder,
  LocalShipping,
  Spa,
  Star,
  ViewModule,
  ViewList
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [wishlist, setWishlist] = useState([]);
  const [viewMode, setViewMode] = useState('grid');

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Categories for filter
  const categories = [
    'All Categories',
    'chairs',
    'tables', 
    'sofas',
    'beds',
    'storage',
    'desks',
    'lighting',
    'decor'
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');
        
        console.log('🔄 Fetching products...');
        
        // Build query parameters
        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (category && category !== 'All Categories') params.append('category', category);
        params.append('sort', sortBy);
        params.append('page', currentPage);
        params.append('limit', '12');
        
        const response = await fetch(`http://localhost:5000/api/products?${params}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('📦 Products data:', data);
        
        if (data.products && Array.isArray(data.products)) {
          console.log(`✅ Loaded ${data.products.length} products`);
          setProducts(data.products);
          setTotalPages(data.pagination?.pages || 1);
        } else if (Array.isArray(data)) {
          console.log(`✅ Loaded ${data.length} products (array format)`);
          setProducts(data);
          setTotalPages(1);
        } else {
          throw new Error('Invalid data format received');
        }
        
      } catch (err) {
        console.error('❌ Failed to load products:', err);
        setError(`Failed to load products: ${err.message}`);
        setProducts(getFallbackProducts());
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchTerm, category, sortBy, currentPage]);

  // Fallback products with enhanced data
  const getFallbackProducts = () => {
    return [
      {
        _id: '1',
        name: "Modern Eco Sofa",
        price: 1299.99,
        comparePrice: 1499.99,
        category: "sofas",
        images: [{ 
          url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop", 
          alt: "Modern eco sofa" 
        }],
        description: "Sustainable sofa made from organic materials with premium comfort",
        shortDescription: "Sustainable sofa made from organic materials",
        sustainability: { ecoScore: 4.2 },
        vendorName: "Eco Furniture Co.",
        stock: 5,
        isFeatured: true,
        tags: ["Eco-Friendly", "Best Seller", "New"],
        rating: 4.8,
        reviewCount: 124,
        deliveryTime: "2-4 weeks"
      },
      {
        _id: '2', 
        name: "Organic Lounge Chair",
        price: 599.99,
        comparePrice: 699.99,
        category: "chairs",
        images: [{ 
          url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400&h=300&fit=crop", 
          alt: "Organic lounge chair" 
        }],
        description: "Ergonomic lounge chair made with certified organic materials",
        shortDescription: "Ergonomic lounge chair made with organic materials",
        sustainability: { ecoScore: 4.0 },
        vendorName: "Eco Furniture Co.",
        stock: 8,
        isFeatured: true,
        tags: ["Organic", "Ergonomic"],
        rating: 4.5,
        reviewCount: 89,
        deliveryTime: "1-2 weeks"
      },
      {
        _id: '3',
        name: "Sustainable Coffee Table", 
        price: 349.99,
        category: "tables",
        images: [{ 
          url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop", 
          alt: "Sustainable coffee table" 
        }],
        description: "Handcrafted coffee table from sustainable bamboo sources",
        shortDescription: "Handcrafted coffee table from bamboo",
        sustainability: { ecoScore: 4.5 },
        vendorName: "Sustainable Living",
        stock: 12,
        isFeatured: false,
        tags: ["Bamboo", "Handcrafted"],
        rating: 4.7,
        reviewCount: 67,
        deliveryTime: "3-5 weeks"
      },
      {
        _id: '4',
        name: "Eco-Friendly Bookshelf",
        price: 459.99,
        comparePrice: 549.99,
        category: "storage",
        images: [{ 
          url: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=300&fit=crop", 
          alt: "Eco-friendly bookshelf" 
        }],
        description: "Spacious bookshelf made from reclaimed wood",
        shortDescription: "Spacious bookshelf from reclaimed wood",
        sustainability: { ecoScore: 4.8 },
        vendorName: "Reclaimed Designs",
        stock: 3,
        isFeatured: true,
        tags: ["Reclaimed Wood", "Limited Stock"],
        rating: 4.9,
        reviewCount: 156,
        deliveryTime: "4-6 weeks"
      },
      {
        _id: '5',
        name: "Bamboo Dining Table",
        price: 899.99,
        category: "tables",
        images: [{ 
          url: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop", 
          alt: "Bamboo dining table" 
        }],
        description: "Large dining table crafted from sustainable bamboo",
        shortDescription: "Large dining table from sustainable bamboo",
        sustainability: { ecoScore: 4.3 },
        vendorName: "Bamboo Crafts",
        stock: 6,
        isFeatured: false,
        tags: ["Bamboo", "Dining"],
        rating: 4.6,
        reviewCount: 92,
        deliveryTime: "2-3 weeks"
      },
      {
        _id: '6',
        name: "Organic Cotton Armchair",
        price: 749.99,
        comparePrice: 849.99,
        category: "chairs",
        images: [{ 
          url: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=300&fit=crop", 
          alt: "Organic cotton armchair" 
        }],
        description: "Comfortable armchair with organic cotton upholstery",
        shortDescription: "Comfortable armchair with organic cotton",
        sustainability: { ecoScore: 4.1 },
        vendorName: "Natural Comfort",
        stock: 4,
        isFeatured: true,
        tags: ["Organic Cotton", "Premium"],
        rating: 4.4,
        reviewCount: 78,
        deliveryTime: "1-3 weeks"
      }
    ];
  };

  // Toggle wishlist
  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Handle category change
  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setCurrentPage(1);
  };

  // Handle sort change
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  // Handle page change
  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    window.scrollTo(0, 0);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setCategory('');
    setSortBy('newest');
    setCurrentPage(1);
  };

  // Product card component for grid view
  const ProductCard = ({ product }) => (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'visible',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }
    }}>
      {/* Product Image with Overlay */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="240"
          image={product.images?.[0]?.url || '/api/placeholder/300/240'}
          alt={product.images?.[0]?.alt || product.name}
          sx={{ 
            objectFit: 'cover',
            transition: 'transform 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)'
            }
          }}
        />
        
        {/* Top Badges */}
        <Box sx={{ position: 'absolute', top: 12, left: 12, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {product.isFeatured && (
            <Chip 
              label="Featured" 
              size="small" 
              color="secondary" 
              sx={{ fontWeight: 'bold', fontSize: '0.7rem' }}
            />
          )}
          {product.stock < 5 && product.stock > 0 && (
            <Chip 
              label="Low Stock" 
              size="small" 
              color="warning" 
              sx={{ fontWeight: 'bold', fontSize: '0.7rem' }}
            />
          )}
        </Box>

        {/* Wishlist Button */}
        <IconButton
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            backgroundColor: 'rgba(255,255,255,0.9)',
            '&:hover': { backgroundColor: 'white' }
          }}
          onClick={() => toggleWishlist(product._id)}
        >
          {wishlist.includes(product._id) ? (
            <Favorite sx={{ color: 'red' }} />
          ) : (
            <FavoriteBorder />
          )}
        </IconButton>

        {/* Eco Score Badge */}
        {product.sustainability?.ecoScore && (
          <Box sx={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            backgroundColor: 'rgba(76, 175, 80, 0.95)',
            color: 'white',
            borderRadius: '20px',
            px: 1.5,
            py: 0.5,
            display: 'flex',
            alignItems: 'center',
            gap: 0.5
          }}>
            <Spa sx={{ fontSize: 16 }} />
            <Typography variant="caption" fontWeight="bold">
              {product.sustainability.ecoScore}
            </Typography>
          </Box>
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
        {/* Product Tags */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
          {product.tags?.slice(0, 2).map((tag, index) => (
            <Chip
              key={index}
              label={tag}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.6rem', height: 20 }}
            />
          ))}
        </Box>

        {/* Product Name */}
        <Typography variant="h6" gutterBottom sx={{ 
          fontWeight: 600,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.name}
        </Typography>

        {/* Rating */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Rating value={product.rating || 4.5} size="small" readOnly />
          <Typography variant="caption" color="text.secondary">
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
            mb: 2
          }}
        >
          {product.shortDescription || product.description?.substring(0, 100) + '...'}
        </Typography>

        {/* Price and Actions */}
        <Box sx={{ mt: 'auto' }}>
          {/* Price */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Typography variant="h6" color="primary" fontWeight="bold">
              ${product.price}
            </Typography>
            {product.comparePrice && product.comparePrice > product.price && (
              <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                ${product.comparePrice}
              </Typography>
            )}
            {product.comparePrice && product.comparePrice > product.price && (
              <Chip 
                label={`Save $${(product.comparePrice - product.price).toFixed(0)}`} 
                size="small" 
                color="error"
                sx={{ fontSize: '0.6rem', height: 20 }}
              />
            )}
          </Box>

          {/* Vendor and Delivery */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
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
            disabled={product.stock === 0}
            component={Link}
            to={`/products/${product._id || product.id}`}
            sx={{
              borderRadius: 2,
              py: 1,
              fontWeight: 600,
              background: 'linear-gradient(45deg, #2E7D32, #4CAF50)',
              '&:hover': {
                background: 'linear-gradient(45deg, #1B5E20, #388E3C)',
                transform: 'translateY(-1px)'
              }
            }}
          >
            {product.stock > 0 ? 'View Details' : 'Out of Stock'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );

  // Product list item component for list view
  const ProductListItem = ({ product }) => (
    <Card sx={{ 
      display: 'flex', 
      mb: 2,
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateX(4px)',
        boxShadow: 2
      }
    }}>
      <CardMedia
        component="img"
        sx={{ width: 200, objectFit: 'cover' }}
        image={product.images?.[0]?.url || '/api/placeholder/200/200'}
        alt={product.name}
      />
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h6" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            {product.shortDescription}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
            <Chip label={product.category} size="small" color="primary" />
            {product.sustainability?.ecoScore && (
              <Chip 
                icon={<Spa />}
                label={`Eco ${product.sustainability.ecoScore}`}
                size="small" 
                color="success" 
              />
            )}
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" color="primary">
            ${product.price}
          </Typography>
          <Button variant="contained" component={Link} to={`/products/${product._id}`}>
            View Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 800,
              background: 'linear-gradient(45deg, #2E7D32, #4CAF50)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              fontSize: { xs: '2.5rem', md: '3.5rem' }
            }}
          >
            Sustainable Collection
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ 
              maxWidth: 600, 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            Discover beautifully crafted, eco-friendly furniture that combines style with sustainability
          </Typography>
        </Box>

        {/* Enhanced Filters Section */}
        <Box sx={{ 
          mb: 4, 
          p: 3, 
          background: 'white',
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.05)'
        }}>
          <Grid container spacing={3} alignItems="center">
            {/* Search */}
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Search sustainable furniture..."
                variant="outlined"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    background: '#f8f9fa'
                  }
                }}
              />
            </Grid>
            
            {/* Category */}
            <Grid item xs={12} md={3}>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Category</InputLabel>
                <Select
                  value={category}
                  onChange={handleCategoryChange}
                  label="Category"
                  sx={{ borderRadius: 2 }}
                >
                  {categories.map((cat) => (
                    <MenuItem key={cat} value={cat === 'All Categories' ? '' : cat}>
                      {cat}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            {/* Sort */}
            <Grid item xs={12} md={3}>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  onChange={handleSortChange}
                  label="Sort By"
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="newest">Newest First</MenuItem>
                  <MenuItem value="priceLow">Price: Low to High</MenuItem>
                  <MenuItem value="priceHigh">Price: High to Low</MenuItem>
                  <MenuItem value="name">Name A-Z</MenuItem>
                  <MenuItem value="popular">Most Popular</MenuItem>
                  <MenuItem value="ecoScore">Eco Rating</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            {/* View Toggle and Clear */}
            <Grid item xs={12} md={2}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton
                  onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                  color={viewMode === 'grid' ? 'primary' : 'default'}
                >
                  {viewMode === 'grid' ? <ViewList /> : <ViewModule />}
                </IconButton>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleClearFilters}
                  sx={{ flex: 1, borderRadius: 2 }}
                >
                  Clear
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Results Summary */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" color="text.secondary">
            Showing {products.length} sustainable products
          </Typography>
          <Badge badgeContent={wishlist.length} color="secondary">
            <IconButton>
              <Favorite />
            </IconButton>
          </Badge>
        </Box>

        {error && (
          <Alert 
            severity="warning" 
            sx={{ 
              mb: 3, 
              borderRadius: 2,
              '& .MuiAlert-message': { fontWeight: 500 }
            }}
            action={
              <Button color="inherit" size="small" onClick={handleClearFilters}>
                RETRY
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {/* Products Grid/List */}
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" py={8}>
            <CircularProgress size={60} thickness={4} />
            <Typography variant="h6" sx={{ ml: 2, color: 'text.secondary' }}>
              Loading sustainable products...
            </Typography>
          </Box>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <Grid container spacing={3}>
                {products.map((product) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={product._id || product.id}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box>
                {products.map((product) => (
                  <ProductListItem key={product._id || product.id} product={product} />
                ))}
              </Box>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Box display="flex" justifyContent="center" sx={{ mt: 6 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                  size="large"
                  sx={{
                    '& .MuiPaginationItem-root': {
                      borderRadius: 2,
                      fontWeight: 600
                    }
                  }}
                />
              </Box>
            )}

            {/* No Results */}
            {products.length === 0 && !loading && (
              <Box textAlign="center" py={8}>
                <Typography variant="h4" color="text.secondary" gutterBottom>
                  🪑 No sustainable products found
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Try adjusting your filters or search terms
                </Typography>
                <Button 
                  variant="contained" 
                  size="large"
                  onClick={handleClearFilters}
                  sx={{ borderRadius: 2, px: 4 }}
                >
                  Show All Products
                </Button>
              </Box>
            )}
          </>
        )}
      </Container>

      {/* Floating Action Button for Mobile Filter */}
      {isMobile && (
        <Fab
          color="primary"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            zIndex: 1000
          }}
        >
          <FilterList />
        </Fab>
      )}
    </Box>
  );
};

export default Products;