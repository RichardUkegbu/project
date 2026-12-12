import React from 'react';
import { Box, Typography, TextField, Container,  Button } from '@mui/material';

export default function NewsLetter() {
  return (

    <Container sx={{ py: 8 }}>
    <Box
      component="form"
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        gap: 70,
        p: 3,
        bgcolor: 'rgba(221, 221, 180, 0.78)',
        boxShadow: 1,
        borderRadius: 2,
      }}
    >
      <Typography variant="h6" component="div"  >
        Stay Updated
      </Typography>
      <Box sx={{  justifyContent: 'flex-end'}} >
      <TextField 
        label="Enter your email"
        variant="outlined"
        size="small"
        type="email"
        required
        sx={{ flexGrow: 1, bgcolor: 'rgba(253, 253, 252, 0.78)',  maxWidth: '220px' }}
      />
      <Button variant="contained" type="submit"  sx={{ ml: 2 , backgroundColor: 'rgba(0, 0, 0, 0.62)' }}>
        Subscribe
      </Button>
      </Box>
    </Box>
      </Container>
  );
}
