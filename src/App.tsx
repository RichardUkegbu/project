

import React from 'react';
import { CssBaseline, Box , Toolbar, useScrollTrigger} from '@mui/material';



import HeroWithNavbar from './HeroWithNavbar';
import BlogCard from './BlogCard';
import GallerySection from './GallerySection';
import FeaturesSection from './FeaturesSection';
import ProductGallery from './ProductGallery';
import CoverImageCTA from './CoverImageCTA';
import TeamSection from './TeamSection';
import Cardo from './Cardo';
import LogoGrid from './LogoGrid';
import ContactForm from './ContactForm';
import NewsLetter from './NewsLetter';
import Footer from './Footer';






const App = () => {
  return (
    <Box   sx={{
    width: '100vw',
    height: '100vh',
    position: 'absolute', // Or 'absolute'
    top: 0,
    left: 0,
    m: 0, // Removes default margins
    p: 0, // Removes default paddings
  }}
>
 


      <CssBaseline /> 
    
      
    
      <Box component="main" sx={{ flexGrow: 1 ,
      
      }}>
        <HeroWithNavbar sx={{border: 'none' }}/>
      </Box>
       <Box component="main" sx={{ flexGrow: 1 ,
      
      }}>
        <BlogCard sx={{border: 'none' }}/>
      </Box>

      <Box component="main" sx={{ flexGrow: 1 ,
      
      }}>
        <GallerySection sx={{border: 'none' }}/>
      </Box>
         <Box component="main" sx={{ flexGrow: 1 ,
      
      }}>
        <FeaturesSection sx={{border: 'none' }}/>
      </Box>
        <Box component="main" sx={{ flexGrow: 1 ,
      
      }}>
        <ProductGallery sx={{border: 'none' }}/>
      </Box>

  
       <Box component="main" sx={{ flexGrow: 1 ,
      
      }}>
        <CoverImageCTA sx={{border: 'none' }}/>
      </Box>
      
       <Box component="main" sx={{ flexGrow: 1 ,
      
      }}>
        < TeamSection sx={{border: 'none' }}/>
      </Box>
     
  
   <Box component="main" sx={{ flexGrow: 1 }}>
        <Cardo/>
      </Box>
      

 
    <Box component="main" sx={{ flexGrow: 1 }}>
      <   LogoGrid/>
       </Box>
         <Box component="main" sx={{ flexGrow: 1 }}>
      <    ContactForm/>
       </Box>

         <Box component="main" sx={{ flexGrow: 1 }}>
      <NewsLetter/>
       </Box>
       

        <Box component="main" sx={{ flexGrow: 1 }}>
      <Footer/>
       </Box>
       
    </Box>
  );
};

export default App;
