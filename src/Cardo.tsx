import React from 'react';
import { Grid, Card, CardContent, Stack, Avatar, Typography, Rating } from '@mui/material';

export default function Cardo() {
  return (

        // 1. Grid Container
    <Grid container spacing={3} sx={{ padding: 3  }}>
      
      {/* 2. Grid Item (Repeated for each card) */}
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
    <Card sx={{ maxWidth: 350, margin: '20px auto', p: 2 }}>
      <CardContent>

        {/* Main vertical stack for all elements */}
        <Stack spacing={3} alignItems="center" sx={{ alignItems: 'center', justifyContent: 'center' }}>
          
          {/* Avatar and Main Title Stacks */}
          <Stack spacing={1.5} alignItems="center">
            <Avatar 
              alt="User Name" 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              sx={{ width: 60, height: 60 }} 
            />
            <Typography variant="h6" component="div" fontWeight="bold">
              ollie
            </Typography>
          </Stack>

          {/* Subtitle and Rating Stacks */}
          <Stack spacing={1} alignItems="center">
            <Typography variant="body2" color="text.secondary">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation 
            </Typography>
            <Rating 
              name="user-rating" 
              value={4.5} 
              precision={0.5} 
              readOnly 
            />
          </Stack>
          
        </Stack>
      </CardContent>
    </Card>
      </Grid>

       {/* 2. Grid Item (Repeated for each card) */}
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
    <Card sx={{ maxWidth: 350, margin: '20px auto', p: 2 }}>
      <CardContent>
        {/* Main vertical stack for all elements */}
        <Stack spacing={3} alignItems="center" sx={{ alignItems: 'center', justifyContent: 'center' }}>
          
          {/* Avatar and Main Title Stacks */}
          <Stack spacing={1.5} alignItems="center">
            <Avatar 
              alt="User Name" 
              src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              sx={{ width: 60, height: 60 }} 
            />
            <Typography variant="h6" component="div" fontWeight="bold">
              ollie
            </Typography>
          </Stack>

          {/* Subtitle and Rating Stacks */}
          <Stack spacing={1} alignItems="center" sx={{ alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="body2" color="text.secondary">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation 
            </Typography>
            <Rating 
              name="user-rating" 
              value={4.5} 
              precision={0.5} 
              readOnly 
            />
          </Stack>
          
        </Stack>
      </CardContent>
    </Card>
      </Grid>

       {/* 2. Grid Item (Repeated for each card) */}
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
    <Card sx={{ maxWidth: 350, margin: '20px auto', p: 2,  }}>
      <CardContent>
        {/* Main vertical stack for all elements */}
        <Stack spacing={3} alignItems="center">
          
          {/* Avatar and Main Title Stacks */}
          <Stack spacing={1.5} alignItems="center" sx={{ alignItems: 'center', justifyContent: 'center' }}>
            <Avatar 
              alt="User Name" 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              sx={{ width: 60, height: 60 
                  
              }} 
            />
            <Typography variant="h6" component="div" fontWeight="bold">
              ollie
            </Typography>
          </Stack>

          {/* Subtitle and Rating Stacks */}
          <Stack spacing={1} alignItems="center">
            <Typography variant="body2" color="text.secondary">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation 
            </Typography>
            <Rating 
              name="user-rating" 
              value={4.5} 
              precision={0.5} 
              readOnly 
            />
          </Stack>
          
        </Stack>
      </CardContent>
    </Card>
      </Grid>
    </Grid>
  );
}
