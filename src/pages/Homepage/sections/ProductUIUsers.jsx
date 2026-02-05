import { useState } from 'react'
import {
  Box,
  Stack,
  Tab,
  Tabs,
  Typography,
} from '@mui/material'
import homepageContent from '../../../constants/homepageContent.json'

const productUIUsers = homepageContent.productUIUsers ?? {}
const SEGMENTS = (productUIUsers.segments ?? [])
  .slice()
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
const defaultTabIndex = Math.max(0, SEGMENTS.findIndex((s) => (s.order ?? 1) === 1))

export function ProductUIUsers() {
  const [value, setValue] = useState(defaultTabIndex)
  const segment = SEGMENTS[value] ?? SEGMENTS[0] ?? { title: '', subheading: '', paragraphs: [] }
  if (SEGMENTS.length === 0) return null

  return (
    <Box
      component="section"
      sx={{
        px: { xs: 2, sm: 4 },
      }}
    >
      {/* Two-column layout: left tabs, right content */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          border: 1,
          borderColor: 'border.main',
          bgcolor: 'background.light',
          overflow: 'hidden',
        }}
      >
        {/* Left column: vertical tabs (~1/4 width) */}
        <Tabs
          value={value}
          onChange={(_, newValue) => setValue(newValue)}
          orientation="vertical"
          variant="scrollable"
          scrollButtons={false}
          sx={{
            flex: { md: '0 0 240px' },
            minHeight: { xs: 'auto', md: 320 },
            borderRight: { md: 1 },
            borderColor: 'border.main',
            '& .MuiTabs-indicator': {
              left: 0,
              right: 'auto',
              width: 3,
              bgcolor: 'text.primary',
            },
            '& .MuiTabs-flexContainer': {
              gap: 0,
            },
            '& .MuiTab-root': {
              alignItems: 'center',
              justifyContent: 'flex-start',
              flexDirection: 'row',
              gap: .5,
              textTransform: 'none',
              minHeight: 56,
              pl: 2,
              pr: 2,
              borderBottom: 1,
              borderColor: 'border.main',
            },
            '& .Mui-selected': {
              bgcolor: 'background.default',
            },
          }}
        >
          {SEGMENTS.map((s, index) => (
            <Tab
              key={s.order}
              icon={
                <Box
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    bgcolor: 'border.main',
                    order: 0,
                  }}
                />
              }
              iconPosition="start"
              label={s.tabName}
              id={`user-segment-tab-${index}`}
              aria-controls={`user-segment-panel-${index}`}
            />
          ))}
        </Tabs>

        {/* Right column: tab content (~3/4 width) */}
        <Box
          role="tabpanel"
          id={`user-segment-panel-${value}`}
          aria-labelledby={`user-segment-tab-${value}`}
          sx={{
            flex: 1,
            minWidth: 0,
            p: { xs: 3, md: 4 },
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {/* Image placeholder (dark rectangle) */}
          <Box
            sx={{
              flex: '0 0 280px',
              height: 200,
              bgcolor: 'border.darker',
              alignSelf: 'center',
              display: { xs: 'none', sm: 'block' },
            }}
          />

          {/* Text content */}
          <Stack gap={2} sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 600 }}>
              {segment.title}
            </Typography>
            <Typography variant="subtitle1" component="p" sx={{ fontWeight: 600 }}>
              {segment.subheading}
            </Typography>
            {segment.paragraphs.map((text, i) => (
              <Typography key={i} variant="body1" component="p">
                {text}
              </Typography>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}
