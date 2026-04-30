import React from 'react';
import { Box, Typography, Button, IconButton } from '@mui/material';
import { ExitToApp as ExitToAppIcon } from '@mui/icons-material';

const Header = () => {
  return (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center', 
      backgroundColor: 'primary.main', 
      color: 'white', 
      height: '48px',
      px: 2,
      flexShrink: 0
    }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mr: 4 }}>
        Logo
      </Typography>
      
      <Box sx={{ display: 'flex', height: '100%', overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' } }}>
        <Button sx={{ color: 'white', px: 3, borderRadius: 0, minWidth: 'auto' }}>
          Dashboard
        </Button>
        <Button sx={{ 
          color: 'primary.main', 
          backgroundColor: 'white', 
          px: 3, 
          borderRadius: 0,
          fontWeight: 'bold',
          minWidth: 'auto',
          '&:hover': { backgroundColor: '#f0f0f0' }
        }}>
          Job
        </Button>
        <Button sx={{ color: 'white', px: 3, borderRadius: 0, minWidth: 'auto' }}>
          Records
        </Button>
      </Box>

      <Box sx={{ flexGrow: 1 }} />

      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Typography variant="body2" sx={{ mr: 1, display: { xs: 'none', sm: 'block' } }}>
          User
        </Typography>
        <IconButton size="small" sx={{ color: 'white' }}>
          <ExitToAppIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Header;
