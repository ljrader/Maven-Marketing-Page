import { Box, Stack, Typography } from '@mui/material'
import homepageContent from '../../../constants/homepageContent.json'

// Leagues from JSON, sorted by order
const leaguesRow = homepageContent.leaguesRow ?? {}
const LEAGUES = (leaguesRow.leagues ?? [])
  .slice()
  .sort((a, b) => a.order - b.order)

export function LeaguesRow() {
  return (
    <Box sx={{ px: { xs: 2, sm: 4 } }}>
      {/* Section header */}
      <Typography
        variant="h6"
        component="h2"
        sx={{
          mb: 2,
        }}
      >
        {leaguesRow.header ?? 'Data from all the major leagues'}
      </Typography>

      {/* Row of leagues: 2-col grid on mobile, horizontal row on sm+ */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            sm: '1fr 1fr',
            md: `repeat(${LEAGUES.length}, 1fr)`,
          },
          bgcolor: 'background.lighter',
        }}
      >
        {LEAGUES.map((league, index) => (
          <Stack
            key={league.name}
            direction="row"
            alignItems="center"
            gap={{ xs: 1, sm: 1.5 }}
            sx={{
              px: { xs: 1.5, sm: 2 },
              py: { xs: 1, sm: 1.5 },
              border: 1,
              borderColor: 'border.main',
            }}
          >
            {/* Logo or light gray circle placeholder */}
            <Box
              component={league.logoURL ? 'img' : 'div'}
              src={league.logoURL || undefined}
              alt={league.name}
              sx={{
                width: { xs: 20, sm: 24 },
                height: { xs: 20, sm: 24 },
                borderRadius: '50%',
                bgcolor: league.logoURL ? 'transparent' : 'border.main',
                flexShrink: 0,
                ...(league.logoURL && {
                  objectFit: 'cover',
                }),
              }}
            />
            <Typography variant="body2" component="span">
              {league.name}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  )
}
