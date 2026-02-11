import { Box, Divider, Stack, Typography } from '@mui/material'
import FormatQuote from '@mui/icons-material/FormatQuote'
import homepageContent from '../../../constants/homepageContent.json'

const testimonialsSection = homepageContent.testimonialsSection ?? {}
const TESTIMONIALS = testimonialsSection.testimonials ?? []

export function TestimonialsSection() {
  return (
    <Box
      component="section"
      sx={{
        px: { xs: 2, sm: 4 },
        py: 8,
      }}
    >
      {/* Heading*/}
      <Stack
        direction="row"
        alignItems="center"
        gap={3}
        sx={{ mb: 6 }}
      >
        <Divider
          sx={{
            flex: 1,
            borderColor: 'text.primary',
            borderBottomWidth: 1,
          }}
        />
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600, flexShrink: 0 }}>
          {testimonialsSection.header ?? 'Real users, real value'}
        </Typography>
        <Divider
          sx={{
            flex: 1,
            borderColor: 'text.primary',
            borderBottomWidth: 1,
          }}
        />
      </Stack>

      {/* Two testimonial cards side-by-side */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={4}
        sx={{
          maxWidth: 900,
          mx: 'auto',
          justifyContent: 'center',
          alignItems: 'stretch',
        }}
      >
        {TESTIMONIALS.map((t, index) => (
          <Box
            key={index}
            sx={{
              flex: { sm: '1 1 0' },
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Quote icon + quote text – icon at top-left, larger than text */}
            <Stack direction="row" alignItems="flex-start" gap={1} sx={{ mb: 3 }}>
              <FormatQuote
                sx={{
                  color: 'text.primary',
                  fontSize: 48,
                  flexShrink: 0,
                }}
              />
              <Typography variant="body1" component="p">
                {t.quote}
              </Typography>
            </Stack>

            {/* Avatar (left) + name + company (stacked to the right) */}
            <Stack direction="row" alignItems="center" gap={2}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  bgcolor: 'border.main',
                  flexShrink: 0,
                }}
              />
              <Stack gap={0.5}>
                <Typography variant="subtitle2" component="p" sx={{ fontWeight: 600 }}>
                  {t.name}
                </Typography>
                <Typography variant="body2" component="p" sx={{ color: 'text.primary' }}>
                  {t.company}
                </Typography>
              </Stack>
            </Stack>
          </Box>
        ))}
      </Stack>

      {/* Bottom full-width separator */}
      <Divider
        sx={{
          mt: 6,
          borderColor: 'text.primary',
          borderBottomWidth: 1,
        }}
      />
    </Box>
  )
}
