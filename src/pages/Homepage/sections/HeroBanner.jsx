import { useState, useEffect } from 'react'
import { Box, Typography, Button, Paper, Grid } from '@mui/material'
import { Link } from '../../../components/Link'
import { DataTableTiny } from '../../../components/ui/DataTableTiny'
import homepageContent from '../../../constants/homepageContent.json'

// Map heroBanner.maven from JSON to slide shape expected by HeroSlide
const heroBanner = homepageContent.heroBanner
const HERO_SLIDES = (heroBanner.maven || [])
  .slice()
  .sort((a, b) => a.order - b.order)
  .map(({ prompt, llmAnswer, table }) => ({
    paperTitle: prompt,
    paperBody: llmAnswer,
    tableTitle: table?.title ?? '',
    tableData: table?.data ?? [],
  }))

const SLIDE_INTERVAL_MS = 8000

function HeroSlide({ slide }) {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '200px',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 105,
          left: 80,
          right: 0,
          zIndex: 1,
          opacity: 0.9,
        }}
      >
        <DataTableTiny title={slide.tableTitle} data={slide.tableData} />
      </Box>
      <Paper
        elevation={4}
        sx={{
          position: 'relative',
          zIndex: 2,
          p: 2,
          borderRadius: 2,
          bgcolor: 'background.paper',
          mt: 3,
          ml: 0,
          maxWidth: '340px',
        }}
      >
        <Typography
          variant="subtitle2"
          component="h2"
          sx={{
            fontWeight: 600,
            fontSize: '0.75rem',
            mb: 1,
          }}
        >
          {slide.paperTitle}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: '0.75rem',
          }}
        >
          {slide.paperBody}
        </Typography>
      </Paper>
    </Box>
  )
}

export function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0)

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, SLIDE_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, px: { xs: 2, sm: 4 } }}>
      <Grid container spacing={4} alignItems="center">
        {/* Left Side */}
        <Grid item xs={12} md={7}>
          <Box>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 600,
                mb: 1,
              }}
            >
              {heroBanner.header}
            </Typography>
            <Typography
              variant="body1"
              component="p"
              sx={{
                mb: 4,
              }}
            >
              {heroBanner.subtitle}
            </Typography>
            <Button
              component={Link}
              to="/request-access"
              variant="outlined"
            >
              Request Access
            </Button>
          </Box>
        </Grid>

        {/* Right Side — Slideshow (fade in/out) */}
        <Grid item xs={12} md={5}>
          <Box sx={{ position: 'relative', overflow: 'hidden' }}>
            {HERO_SLIDES.map((slide, index) => (
              <Box
                key={index}
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                sx={{
                  position: index === 0 ? 'relative' : 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  opacity: index === activeIndex ? 1 : 0,
                  pointerEvents: index === activeIndex ? 'auto' : 'none',
                  cursor: 'pointer',
                  transition: (theme) =>
                    theme.transitions.create('opacity', {
                      duration: 500,
                      easing: theme.transitions.easing.easeInOut,
                    }),
                }}
              >
                <HeroSlide slide={slide} />
              </Box>
            ))}
            {/* Dot indicators — centered below the slide */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 1.5,
                mt: 12,
                py: 1,
              }}
            >
              {HERO_SLIDES.map((_, index) => (
                <Box
                  key={index}
                  component="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  sx={{
                    width: 12,
                    height: 12,
                    minWidth: 12,
                    minHeight: 12,
                    borderRadius: '50%',
                    border: 'none',
                    p: 0,
                    cursor: 'pointer',
                    bgcolor:
                      index === activeIndex ? 'dualGrey.main' : 'border.dark',
                    opacity: index === activeIndex ? 1 : 0.6,
                    transition: (theme) =>
                      theme.transitions.create(['opacity', 'background-color']),
                    '&:hover': {
                      opacity: 1,
                      bgcolor: 'dualGrey.main',
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}
