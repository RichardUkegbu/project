import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Container, 
  useScrollTrigger, 
  IconButton, 
  Drawer, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemButton 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export default function HeroWithNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 50,
  });

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = ['Features', 'About'];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', width: 250, pt: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 2, mb: 1 }}>
        <IconButton>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem sx={{ px: 2, pt: 2 }}>
          <Button 
            variant="contained" 
            disableElevation 
            fullWidth 
            sx={{ backgroundColor: 'rgba(110, 7, 7, 0.8)' }}
          >
            Sign Up
          </Button>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box 
      sx={{ 
        flexGrow: 1, 
        minHeight: '100vh', 
        width: '100%', 
        display: 'flex', 
        flexDirection: 'column',  
        backgroundSize: 'cover',  
        backgroundPosition: 'center',
        backgroundImage: 'url("https://images.unsplash.com/photo-1740851952883-5525408247dd?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
      }}
    >
      {/* Navbar Section */}
      <AppBar 
        position="fixed" 
        color="transparent" 
        elevation={trigger ? 4 : 0} 
        sx={{    
          backgroundColor: trigger ? 'rgba(122, 122, 78, 0.85)' : 'transparent',
          backdropFilter: trigger ? 'blur(8px)' : 'none',
          transition: 'all 0.3s ease-in-out',
          color: trigger ? 'text.primary' : 'white', 
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ flexGrow: 1, fontWeight: 700, color: 'common.white' }}
            >
              BrandLogo
            </Typography>

            {/* Desktop Navigation Links */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
              {navItems.map((item) => (
                <Button key={item} color="inherit" sx={{ color: 'common.white' }}>
                  {item}
                </Button>
              ))}
              <Button 
                variant="contained" 
                disableElevation 
                sx={{ ml: 2, backgroundColor: 'rgba(110, 7, 7, 0.62)', '&:hover': { backgroundColor: 'rgba(110, 7, 7, 0.8)' } }}
              >
                Sign Up
              </Button>
            </Box>

            {/* Mobile Menu Hamburger Icon */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' }, color: 'common.white' }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Hero Content Section */}
      <Container 
        maxWidth="md" 
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          alignItems: 'center', 
          textAlign: 'center', 
          py: 8,
          mt: { xs: 8, md: 0 } // Add top margin on mobile so text isn't covered by fixed app bar
        }}
      >
        <Box>
          <Typography 
            variant={{ xs: 'h4', sm: 'h3', md: 'h2' }} 
            component="h1" 
            gutterBottom 
            sx={{ fontWeight: 800, color: 'text.primary' }}
          >
            Build Faster with Material UI
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary" 
            paragraph 
            sx={{ mb: 4, fontSize: { xs: '1rem', md: '1.25rem' } }}
          >
            Create stunning, responsive web applications with pre-built components and modern design systems.
          </Typography>
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' }, 
              justifyContent: 'center', 
              gap: 2 
            }}
          >
            <Button 
              variant="contained" 
              size="large" 
              disableElevation 
              sx={{ backgroundColor: 'rgba(110, 7, 7, 0.62)', width: { xs: '100%', sm: 'auto' } }}
            >
              Get Started
            </Button>
            <Button 
              variant="contained" 
              size="large" 
              disableElevation 
              sx={{ backgroundColor: 'rgba(85, 34, 34, 0.62)', width: { xs: '100%', sm: 'auto' } }}
            >
              Learn More
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}