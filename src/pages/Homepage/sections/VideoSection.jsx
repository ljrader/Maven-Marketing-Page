import { alpha } from '@mui/material/styles'
import { Box, Button, Stack, Typography } from '@mui/material'
import PlayArrow from '@mui/icons-material/PlayArrow'
import { Link } from '../../../components/Link'
import homepageContent from '../../../constants/homepageContent.json'

const videoSection = homepageContent.videoSection ?? {}

/**
 * Section: video (from Figma).
 * Renders a CTA bar and a video area. Header and youtubeId come from homepageContent.videoSection; youtubeId can be overridden via prop.
 */
export function VideoSection({ youtubeId: youtubeIdProp }) {
  const youtubeId = youtubeIdProp ?? videoSection.youtubeId ?? ''
  return (
    <Box
      component="section"
      sx={{
        px: { xs: 2, sm: 4 },
      }}
    >
      {/* Top CTA bar: light grey, "Start Using Maven Today" + Request Access button */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          py: 2,
          px: 3,
          bgcolor: 'background.light',
          borderTop: 1,
          borderLeft: 1,
          borderRight: 1,
          borderColor: 'border.main',
          borderRadius: '8px 8px 0 0',
        }}
      >
        <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
          {videoSection.header ?? 'Start Using Maven Today'}
        </Typography>
        <Button component={Link} to="/request-access" variant="outlined">
          Request Access
        </Button>
      </Stack>

      {/* Video area: placeholder or embedded YouTube */}
      <Box
        sx={{
          position: 'relative',
          aspectRatio: '16 / 9',
          bgcolor: 'background.default',
          border: 1,
          borderTop: 0,
          borderColor: 'border.main',
          borderRadius: '0 0 8px 8px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {youtubeId ? (
          <iframe
            title="Maven video"
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=0`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 'none',
            }}
          />
        ) : (
          <Box
            component="span"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 80,
              height: 80,
              borderRadius: '50%',
            bgcolor: (theme) => alpha(theme.palette.common.black, 0.6),
            color: 'background.lighter',
            }}
            aria-hidden
          >
            <PlayArrow sx={{ fontSize: 48, ml: 0.5 }} />
          </Box>
        )}
      </Box>
    </Box>
  )
}
