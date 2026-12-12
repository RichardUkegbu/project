import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardMedia,
  Typography,
  Modal,
  IconButton,
  Button,
  Chip
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import VisibilityIcon from '@mui/icons-material/Visibility';

// Sample product data
const products = [
  {
    id: 1,
    title: 'Minimalist Chair',
    category: 'Furniture',
    price: '$149.00',
    description: 'Ergonomic wooden chair designed for modern living spaces.',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Smart Headphones',
    category: 'Electronics',
    price: '$299.00',
    description: 'Noise-canceling wireless headphones with premium sound quality.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Classic Timepiece',
    category: 'Accessories',
    price: '$199.00',
    description: 'Elegant leather strap analog watch suitable for any occasion.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  },
];

export default function ProductGallery() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleOpen = (product) => setSelectedProduct(product);
  const handleClose = () => setSelectedProduct(null);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Section Header */}
      <Box textAlign="center" mb={6}>
        <Typography variant="h4" component="h2" fontWeight="bold" gutterBottom>
          Featured Products
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Hover over products to view quick details, or click to enlarge.
        </Typography>
      </Box>

      {/* Responsive Gallery Grid */}
      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4}>
            <Card
              onClick={() => handleOpen(product)}
              sx={{
                position: 'relative',
                borderRadius: 3,
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: 3,
                '&:hover .hover-overlay': {
                  opacity: 1,
                },
                '&:hover .gallery-image': {
                  transform: 'scale(1.08)',
                },
              }}
            >
              {/* Image with Zoom Animation */}
              <CardMedia
                className="gallery-image"
                component="img"
                height="320"
                image={product.image}
                alt={product.title}
                sx={{
                  transition: 'transform 0.4s ease-in-out',
                }}
              />

              {/* Hover Overlay Container */}
              <Box
                className="hover-overlay"
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  bgcolor: 'rgba(0, 0, 0, 0.75)',
                  color: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 3,
                  textAlign: 'center',
                  opacity: 0,
                  transition: 'opacity 0.3s ease-in-out',
                }}
              >
                <Chip
                  label={product.category}
                  size="small"
                  color="primary"
                  sx={{ mb: 1 }}
                />
                <Typography variant="h6" fontWeight="bold">
                  {product.title}
                </Typography>
                <Typography variant="h6" color="secondary.light" sx={{ my: 1 }}>
                  {product.price}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
                  {product.description}
                </Typography>
                <Button
                  variant="outlined"
                  color="inherit"
                  size="small"
                  startIcon={<VisibilityIcon />}
                  sx={{ borderRadius: 5 }}
                >
                  View Details
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Modal Lightbox for Click Event */}
      <Modal
        open={Boolean(selectedProduct)}
        onClose={handleClose}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
        }}
      >
        <Box
          sx={{
            position: 'relative',
            bgcolor: 'background.paper',
            borderRadius: 3,
            boxShadow: 24,
            maxWidth: 600,
            width: '100%',
            overflow: 'hidden',
            outline: 'none',
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={handleClose}
            sx={{
              position: 'absolute',
              top: 10,
              right: 10,
              zIndex: 1,
              bgcolor: 'rgba(0, 0, 0, 0.5)',
              color: 'white',
              '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.7)' },
            }}
          >
            <CloseIcon />
          </IconButton>

          {selectedProduct && (
            <Box>
              <Box
                component="img"
                src={selectedProduct.image}
                alt={selectedProduct.title}
                sx={{
                  width: '100%',
                  maxHeight: 400,
                  objectFit: 'cover',
                }}
              />
              <Box sx={{ p: 3 }}>
                <Typography variant="caption" color="primary" fontWeight="bold">
                  {selectedProduct.category.toUpperCase()}
                </Typography>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  {selectedProduct.title}
                </Typography>
                <Typography variant="h6" color="primary" gutterBottom>
                  {selectedProduct.price}
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  {selectedProduct.description}
                </Typography>
                <Button variant="contained" fullWidth size="large">
                  Add to Cart
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </Modal>
    </Container>
  );
}