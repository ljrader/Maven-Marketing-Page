import { Box, Stack, Typography } from '@mui/material'
import homepageContent from '../../../constants/homepageContent.json'

const productAPIUsecasesSection = homepageContent.productAPIUsecasesSection ?? {}
const USE_CASES = productAPIUsecasesSection.useCases ?? []

// Grid layout: first item spans full-height left column; rest fill 2×2 on the right. Defined here so content stays layout-agnostic.
const USE_CASE_GRID_PLACEMENT = [
  { gridColumn: { md: 1 }, gridRow: { md: '1 / -1' } },
  { gridColumn: { md: 2 }, gridRow: { md: 1 } },
  { gridColumn: { md: 3 }, gridRow: { md: 1 } },
  { gridColumn: { md: 2 }, gridRow: { md: 2 } },
  { gridColumn: { md: 3 }, gridRow: { md: 2 } },
]

function ShapePlaceholder({ shape }) {
  if (shape === 'circle') {
    return (
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          bgcolor: 'border.main',
          flexShrink: 0,
          mb: 2,
          mx: { xs: 'auto', md: 0 },
        }}
      />
    )
  }
  if (shape === 'tallRect') {
    return (
      <Box
        sx={{
          width: 24,
          height: 48,
          borderRadius: 2,
          bgcolor: 'border.main',
          flexShrink: 0,
          alignSelf: 'flex-start',
        }}
      />
    )
  }
  if (shape === 'wideRect') {
    return (
      <Box
        sx={{
          width: 64,
          height: 24,
          borderRadius: 0,
          bgcolor: 'border.main',
          flexShrink: 0,
          mb: 1,
          mx: { xs: 'auto', md: 0 },
        }}
      />
    )
  }
  if (shape === 'triangle') {
    return (
      <Box
        sx={{
          width: 0,
          height: 0,
          borderLeft: '20px solid transparent',
          borderRight: '20px solid transparent',
          borderBottom: '36px solid',
          borderBottomColor: 'border.main',
          flexShrink: 0,
          alignSelf: 'flex-end',
        }}
      />
    )
  }
  return null
}

export function ProductAPIUsecasesSection() {
  return (
    <Box
      component="section"
      sx={{
        px: { xs: 2, sm: 4 },
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
          gridTemplateRows: { md: '1fr 1fr' },
          border: 1,
          borderColor: 'border.main',
          bgcolor: 'background.light',
          overflow: 'hidden',
          minHeight: { md: 400 },
        }}
      >
        {USE_CASES.map((uc, i) => {
          const placement = USE_CASE_GRID_PLACEMENT[i] ?? {}
          return (
          <Box
            key={uc.id}
            sx={{
              p: 3,
              borderRight: 1,
              borderBottom: 1,
              borderColor: 'border.main',
              display: 'flex',
              flexDirection: 'column',
              alignItems: { xs: 'center', md: uc.shape === 'tallRect' || uc.shape === 'triangle' ? 'flex-start' : 'center' },
              textAlign: { xs: 'center', md: uc.shape === 'tallRect' || uc.shape === 'triangle' ? 'left' : 'center' },
              '&:nth-of-type(3n)': { borderRight: 0 },
              '&:nth-of-type(n + 4)': { borderBottom: { md: 0 } },
              ...placement,
              ...(uc.shape === 'tallRect' && {
                flexDirection: 'row',
                gap: 2,
                alignItems: 'flex-start',
                textAlign: 'left',
              }),
              ...(uc.shape === 'triangle' && {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: 2,
                textAlign: 'left',
              }),
            }}
          >
            {uc.shape === 'tallRect' && <ShapePlaceholder shape={uc.shape} />}
            <Stack gap={1} sx={{ flex: 1, minWidth: 0 }}>
              {(uc.shape === 'circle' || uc.shape === 'wideRect') && (
                <ShapePlaceholder shape={uc.shape} />
              )}
              <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600 }}>
                {uc.title}
              </Typography>
              <Typography variant="body2" component="p">
                {uc.description}
              </Typography>
            </Stack>
            {uc.shape === 'triangle' && <ShapePlaceholder shape={uc.shape} />}
          </Box>
          )
        })}
      </Box>
    </Box>
  )
}
