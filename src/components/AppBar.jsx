import { useState, useEffect } from 'react'
import { AppBar as MuiAppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { Link } from './Link'

export function AppBar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <MuiAppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.lighter',
        borderBottom: isScrolled ? 1 : 0,
        borderColor: 'divider',
      }}
    >
      <Toolbar>
        <Typography
          variant="h2"
          component={Link}
          to="/"
          sx={{ 
            flexGrow: 1, 
            fontWeight: 700, 
            color: 'text.primary',
            textDecoration: 'none',
            cursor: 'pointer',
            '&:hover': {
              opacity: 0.8
            }
          }}
        >
          Maven
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            component={Link}
            to="/request-access"
            variant="outlined"
          >
            Request Access
          </Button>
          <Button
            component={Link}
            to="/login"
            variant="outlined"
          >
            Login
          </Button>
        </Box>
      </Toolbar>
    </MuiAppBar>
  )
}
