import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';

export default function CoverImageCTA() {
  return (
    <Box
      sx={{
        position: 'relative',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1785270101102-fe2b694a024f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        color: '#ffffff',
        py: 8,
      }}
    >
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Typography variant="h3"  sx={{ mb: 4, opacity: 0.9 }}>
          Ready to Elevate Your Business?
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
          Join thousands of developers building beautiful interfaces faster with MUI.
        </Typography>
        <Button variant="contained" color="#ffffff'" size="large" sx={{ px: 4, py: 1.5   , backgroundColor: 'rgba(110, 7, 7, 0.62)'}}>
          Get Started Now
        </Button>
      </Container>
    </Box>
  );
}
