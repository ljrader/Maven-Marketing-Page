import { Box, Stack, Typography } from '@mui/material'
import homepageContent from '../../../constants/homepageContent.json'
import mavenUiImage from '../../../assets/images/maven-ui-in_shape.png'

// Resolve imgURL from content: asset key → imported image, or use as URL if it looks like one
const UI_USAGE_IMAGES = { 'maven-ui-in_shape': mavenUiImage }
const productUISection = homepageContent.productUISection ?? {}
const defaultHeader = 'Purpose-Built for Your Needs. Easy to use Web App'
const defaultSubtitle = "Experience the full depth of Maven's sports-specific AI through a clean, easy-to-use interface built for your use cases."
const imgSrc = productUISection.imgURL
  ? (UI_USAGE_IMAGES[productUISection.imgURL] ?? (productUISection.imgURL.startsWith('http') ? productUISection.imgURL : mavenUiImage))
  : mavenUiImage

export function ProductUISection() {
  return (
    <Box
      component="section"
      sx={{
        mx: { xs: -2, sm: -4 },
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        minHeight: { md: 480 },
        overflow: 'hidden',
      }}
    >
      {/* Left panel: promotional copy, light background */}
      <Box
        sx={{
          flex: { md: '1 1 50%' },
          py: { xs: 6, md: 10 },
          pl: { xs: 3, sm: 5, md: 6 },
          pr: { xs: 3, sm: 4 },
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Stack gap={2} sx={{ maxWidth: 520 }}>
          <Typography variant="h4" component="h2">
            {productUISection.header ?? defaultHeader}
          </Typography>
          <Stack component="div" gap={1}>
            <Typography variant="body1" component="p">
              {productUISection.subtitle ?? defaultSubtitle}
            </Typography>
          </Stack>
        </Stack>
      </Box>

      {/* Right panel: bitmap image, dark background */}
      <Box
        sx={{
          flex: { md: '1 1 50%' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 4, md: 6 },
          px: { xs: 2, sm: 4 },
          marginLeft: { md: -2 },
          position: 'relative',
          zIndex: 0,
        }}
      >
        <Box
          component="img"
          src={imgSrc}
          alt="Maven app interface showing chat, data table, and query input"
          sx={{
            maxWidth: '100%',
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </Box>
    </Box>
  )
}
