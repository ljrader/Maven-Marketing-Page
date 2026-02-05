import { Box, Stack, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import { teal } from '@mui/material/colors'
import homepageContent from '../../../constants/homepageContent.json'

// Compare section content from JSON, sorted by order
const compareToCompetitorsSection = homepageContent.compareToCompetitorsSection ?? {}
const COMPARE_ROWS = (compareToCompetitorsSection.items ?? [])
  .slice()
  .sort((a, b) => a.order - b.order)

export function CompareToCompetitorsSection() {
  return (
    <Box sx={{ px: { xs: 2, sm: 4 } }}>
      {/* Section heading */}
      <Typography variant="h4" component="h2" sx={{ mb: 1 }}>
        {compareToCompetitorsSection.header ?? 'Built for Reliability, Not Just General Chat'}
      </Typography>
      <Typography variant="body1" component="p" sx={{ mb: 4 }}>
        {compareToCompetitorsSection.subtitle ?? 'Engineered for precision. Rooted in depth. Driven by advanced sports analytics.'}
      </Typography>

      {/* Comparison table: number | Maven | Other GPTs */}
      <Stack>
        {/* Column headers */}
        <Stack direction="row" sx={{ mb: 0 }}>
          <Box sx={{ width: 48, flexShrink: 0 }} />
          <Stack direction="row" sx={{ flex: 1 }}>
            <Box sx={{ flex: 1, px: 2, py: 1.5, borderBottom: 1, borderColor: 'border.main' }}>
              <Typography variant="subtitle2" component="span" sx={{ fontWeight: 600 }}>
                {compareToCompetitorsSection.mavenLabel ?? 'Lorem'}
              </Typography>
            </Box>
            <Box sx={{ flex: 1, px: 2, py: 1.5, borderBottom: 1, borderColor: 'border.main' }}>
              <Typography variant="subtitle2" component="span" sx={{ fontWeight: 600 }}>
                {compareToCompetitorsSection.otherLabel ?? 'Ipsum'}
              </Typography>
            </Box>
          </Stack>
        </Stack>

        {/* Comparison rows */}
        {COMPARE_ROWS.map((row, index) => (
          <Stack key={index} direction="row" sx={{ borderBottom: index < COMPARE_ROWS.length - 1 ? 1 : 0, borderColor: 'border.main' }}>
            {/* Row number – large, light gray */}
            <Box
              sx={{
                width: 48,
                flexShrink: 0,
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                pt: 2,
                pb: 2,
              }}
            >
              <Typography
                variant="h4"
                component="span"
                sx={{ color: 'border.main', fontWeight: 600 }}
              >
                {index + 1}
              </Typography>
            </Box>

            {/* Maven cell – light green background */}
            <Box
              sx={{
                flex: 1,
                px: 2,
                py: 2,
                bgcolor: alpha(teal.A100, 0.4),
              }}
            >
              <Typography variant="subtitle2" component="div" sx={{ fontWeight: 600, mb: 0.5 }}>
                {row.maven.title}
              </Typography>
              <Typography variant="body2" component="div">
                {row.maven.description}
              </Typography>
            </Box>

            {/* Other GPTs cell – light gray background */}
            <Box
              sx={{
                flex: 1,
                px: 2,
                py: 2,
                bgcolor: 'background.default',
              }}
            >
              <Typography variant="subtitle2" component="div" sx={{ fontWeight: 600, mb: 0.5 }}>
                {row.other.title}
              </Typography>
              <Typography variant="body2" component="div">
                {row.other.description}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Stack>
    </Box>
  )
}
