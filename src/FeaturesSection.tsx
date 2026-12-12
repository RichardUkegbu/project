import React from 'react';
import { Box, Container, Grid, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import ShieldIcon from '@mui/icons-material/Shield';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

// Mock data for the features
const features = [
  {
    title: 'Core features',
    description: 'They directly fulfill the main user need.',
    icon: <ElectricBoltIcon sx={{ color: '#ff9800', fontSize: 40 }} />, // Orange icon
  },
  {
    title: 'Save Time Today',
    description: 'Cut out low value distractions.',
    icon: <ShieldIcon sx={{ color: '#4caf50', fontSize: 40 }} />, // Green icon
  },
  {
    title: 'Work better',
    description: 'Prioritizing high value impact tasks.',
    icon: <AutoAwesomeIcon sx={{ color: '#2196f3', fontSize: 40 }} />, // Blue icon
  },
    
];

export default function FeaturesSection() {
  return (
    
    <Container sx={{ py: 8 }}>
      <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
          What The Brand Does
        </Typography>
      <Grid container spacing={15}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Box 
              sx={{
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                borderRadius: 2,
                boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)',
                backgroundColor: 'background.paper',
              }}
            >
              {/* Colorful Icon Container */}
              <Box sx={{ mb: 2 }}>
                {feature.icon}
              </Box>

              {/* Title */}
              <Typography variant="h6" component="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                {feature.title}
              </Typography>

              {/* Description */}
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, flexGrow: 1 }}>
                {feature.description}
              </Typography>

              {/* Learn More Link */}
              <Button 
                variant="text" 
                color="primary" 
                endIcon={<ArrowForwardIcon />}
                href={`/features/${index}`} // Replace with your routing logic (e.g., component={Link} to="...")
                sx={{ 
                  p: 0, 
                  textTransform: 'none',
                  fontWeight: 'bold',
                  '&:hover': { backgroundColor: 'transparent', textDecoration: 'underline' }
                }}
              >
                Learn More
              </Button>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
