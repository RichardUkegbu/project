import React from 'react';
import { Box, Container, Grid, Stack, Typography, Link } from '@mui/material';

export default function Footer() {
  return (
    <Box 
      component="footer" 
      sx={{ 
        bgcolor: 'rgba(122, 122, 78, 0.78)', 
        py: 6, 
        borderTop: '1px solid', 
        borderColor: 'divider' 
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={10} justifyContent="space-between" columns={6}>
          
          {/* Column 1: Brand / Description */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Richard Blog
            </Typography>
            <Typography variant="body2" color="text.secondary">
              We are dedicated to building high-quality solutions for our users.
            </Typography>
          </Grid>

          {/* Column 2: Links 1 */}
          <Grid item xs={6} sm={2}>
            <Typography variant="subtitle1" color="text.primary" gutterBottom>
              Explore
            </Typography>
            <Stack spacing={1}>
              <Link href="#" color="text.secondary" underline="hover">About</Link>
              <Link href="#" color="text.secondary" underline="hover">Careers</Link>
              <Link href="#" color="text.secondary" underline="hover">Blog</Link>
            </Stack>
          </Grid>

          {/* Column 3: Links 2 */}
          <Grid item xs={6} sm={2}>
            <Typography variant="subtitle1" color="text.primary" gutterBottom>
              Explore
            </Typography>
            <Stack spacing={1}>
              <Link href="#" color="text.secondary" underline="hover">Privacy</Link>
              <Link href="#" color="text.secondary" underline="hover">Terms</Link>
            </Stack>
          </Grid>


           <Grid item xs={6} sm={2}>
            <Typography variant="subtitle1" color="text.primary" gutterBottom>
              Explore
            </Typography>
            <Stack spacing={1}>
              <Link href="#" color="text.secondary" underline="hover">Privacy</Link>
              <Link href="#" color="text.secondary" underline="hover">Terms</Link>
            </Stack>
          </Grid>

              <Grid item xs={6} sm={2}>
            <Typography variant="subtitle1" color="text.primary" gutterBottom>
              Explore
            </Typography>
            <Stack spacing={1}>
              <Link href="#" color="text.secondary" underline="hover">Privacy</Link>
              <Link href="#" color="text.secondary" underline="hover">Terms</Link>
            </Stack>
          </Grid>

              <Grid item xs={6} sm={2}>
            <Typography variant="subtitle1" color="text.primary" gutterBottom>
              Explore
            </Typography>
            <Stack spacing={1}>
              <Link href="#" color="text.secondary" underline="hover">Privacy</Link>
              <Link href="#" color="text.secondary" underline="hover">Terms</Link>
            </Stack>
          </Grid>

              <Grid item xs={6} sm={2}>
            <Typography variant="subtitle1" color="text.primary" gutterBottom>
              Explore
            </Typography>
            <Stack spacing={1}>
              <Link href="#" color="text.secondary" underline="hover">Privacy</Link>
              <Link href="#" color="text.secondary" underline="hover">Terms</Link>
            </Stack>
          </Grid>

              <Grid item xs={6} sm={2}>
            <Typography variant="subtitle1" color="text.primary" gutterBottom>
              Explore
            </Typography>
            <Stack spacing={1}>
              <Link href="#" color="text.secondary" underline="hover">Privacy</Link>
              <Link href="#" color="text.secondary" underline="hover">Terms</Link>
               <Link href="#" color="text.secondary" underline="hover">Terms</Link>
            </Stack>
          </Grid>

        </Grid>

        {/* Bottom Copyright */}
        <Box mt={5}>
          <Typography variant="body2" color="text.secondary" align="center">
            {'Copyright © '}
            <Link color="inherit" href="#">
              Your Website
            </Link>{' '}
            {new Date().getFullYear()}
            {'.'}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
