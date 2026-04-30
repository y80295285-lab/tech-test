import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#001AFF', // Bright blue
      dark: '#000D80', // Dark blue
    },
    success: {
      main: '#06331D', // Dark green text
      light: '#DCFAEB', // Light green background
    },
    error: {
      main: '#BF1D1D', // Red
    },
    info: {
      main: '#1976d2',
    },
    background: {
      default: '#f4f5f7',
      paper: '#ffffff',
    },
    text: {
      primary: '#101114', // Very dark grey/black
      secondary: '#666666',
    }
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    button: {
      textTransform: 'none',
      fontWeight: 600,
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }
      }
    }
  }
});

export default theme;
