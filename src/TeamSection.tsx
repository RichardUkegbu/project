import React from 'react';
import { Grid, Card, CardContent, CardMedia,  Container, Typography } from '@mui/material';

const teamMembers = [
  { id: 1, name: 'elsie', role: 'Manager', image: 'https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 2, name: 'elsie', role: 'Developer', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 3, name: 'elsie', role: 'Designer', image: 'https://images.unsplash.com/photo-1785631829488-1042b6e97f2d?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 4, name: 'elsie', role: 'Developer', image: 'https://images.unsplash.com/photo-1762810629910-5ad48ad9b181?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 5, name: 'elsie', role: 'Developer', image: 'https://images.unsplash.com/photo-1780281066305-973ccdbe2d93?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

];

export default function TeamSection() {
  return (
     <Container sx={{ py: 8 }}>
    <Grid container spacing={3} padding={2} justifyContent="center">
      {teamMembers.map((member) => (
        <Grid item xs={12} sm={6} md={2.4} key={member.id} >
          <Card  sx={{ height: '100%' }}>
            <CardMedia component="img" height="300" width="200" image={member.image} alt={member.name}  />
            <CardContent>
              <Typography variant="h6">{member.name}</Typography>
              <Typography variant="body2" color="text.secondary">{member.role}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
     </Container>
  );
}
