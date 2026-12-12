import React from 'react';
import { 
  Card, 
  CardActions, 
  CardContent, 
  Grid,
  CardMedia, 
  Button, 
   Container,
  Typography, 
  Box 
} from '@mui/material';

export default function BlogCard() {
  return (
      

    <Container sx={{ py: 8 }}>
    <Grid container spacing={15}>
        <Grid size={6} item xs={6}> 
    <Card sx={{ maxWidth: 800, margin: 'auto', boxShadow: 3 }}>
      {/* Large Featured Image */}
       
      <CardMedia
        component="img"
        height="380" // Controls the size/height of the large image
        image="https://plus.unsplash.com/premium_photo-1783332574457-4ddae835e2e9?q=80&w=895&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Ds"
        alt="Blog featured image"
        sx={{ objectFit: 'cover' }}
      />
      
      {/* Content Area */}



      
      
    </Card>
    </Grid>

    


<Grid size={6} item xs={6}> 
    <Card sx={{ maxWidth: 700, margin: 'auto', boxShadow: 3 }}>
      {/* Large Featured Image */}
       
     

      
      <CardContent sx={{ padding: 3 }}>
        {/* Meta Tag / Category */}
        <Typography 
          variant="overline" 
          color="text.secondary" 
          component="div"
          fontWeight="bold"
        >
          Technology
        </Typography>

        {/* Blog Title */}
        <Typography 
          gutterBottom 
          variant="h4" 
          component="h2" 
          fontWeight="bold"
        >
          Designing the Perfect User Interface
        </Typography>

        {/* Paragraph Excerpt */}
        <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
          Discover the foundational principles of user experience design. 
          Learn how spacing, typography, and responsive grid layouts can turn 
          a cluttered dashboard into a clean, intuitive product.
        </Typography>
      </CardContent>

      {/* Action Buttons */}
      <CardActions sx={{ px: 3, pb: 3, justifyContent: 'space-between' }}>
        <Button size="medium" variant="contained" sx={{ ml: 2 , backgroundColor: 'rgba(110, 7, 7, 0.62)' }}>
          Read Full Post
        </Button>
        <Typography variant="caption" color="text.secondary">
          
        </Typography>
      </CardActions>
    </Card>
    </Grid>

    


    


</Grid>
   </Container>
  );
}
