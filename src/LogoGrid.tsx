import { Grid, Box } from '@mui/material';

const logos = [
  { id: 1, name: 'Logo 1', src: 'https://images.unsplash.com/photo-1775513143262-bccd605c5dd8?q=80&w=1608&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 2, name: 'Logo 2', src: 'https://images.unsplash.com/photo-1654277041218-84424c78f0ae?q=80&w=1462&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 3, name: 'Logo 3', src: 'https://images.unsplash.com/photo-1658203897369-e465cf1c5758?q=80&w=862&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 4, name: 'Logo 4', src: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
   { id: 4, name: 'Logo 4', src: 'https://images.unsplash.com/photo-1662052955098-042b46e60c2b?q=80&w=862&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
 { id: 4, name: 'Logo 4', src: 'https://images.unsplash.com/photo-1562783912-21ad31ee2a83?q=80&w=948&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
 { id: 4, name: 'Logo 4', src: 'https://images.unsplash.com/photo-1662057168154-89300791ad6e?q=80&w=1460&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
 { id: 4, name: 'Logo 4', src: 'https://images.unsplash.com/photo-1551263640-1c007852f616?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },

];

export default function LogoGrid() {
  return (
    <Grid container spacing={4} alignItems="center" justifyContent="center">
      {logos.map((logo) => (
        <Grid item xs={6} sm={4} md={3} key={logo.id}>
          <Box
            component="img"
            src={logo.src}
            alt={logo.name}
            sx={{ width: '100%', maxHeight: 185, objectFit: 'contain' }}
          />
        </Grid>
      ))}
    </Grid>
  );
}
