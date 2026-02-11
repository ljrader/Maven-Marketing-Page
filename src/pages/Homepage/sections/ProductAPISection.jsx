import { Box, Stack, Typography } from '@mui/material'
import homepageContent from '../../../constants/homepageContent.json'
import mavenApiImage from '../../../assets/images/maven-api-image_in_shape.png'

const productAPISection = homepageContent.productAPISection ?? {}
const API_MCP_IMAGES = { 'maven-api-image_in_shape': mavenApiImage }
const apiMcpImgSrc = productAPISection.imgURL
  ? (API_MCP_IMAGES[productAPISection.imgURL] ?? (productAPISection.imgURL.startsWith('http') ? productAPISection.imgURL : mavenApiImage))
  : mavenApiImage

export function ProductAPISection() {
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
      {/* Left panel: API/code editor bitmap image */}
      <Box
        sx={{
          flex: { md: '1 1 50%' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 4, md: 6 },
          px: { xs: 2, sm: 4 },
          position: 'relative',
          zIndex: 0,
        }}
      >
        <Box
          component="img"
          src={apiMcpImgSrc}
          alt="Maven API/MCP code example and integration"
          sx={{
            maxWidth: '100%',
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </Box>

      {/* Right panel: promotional copy, light grey, centered text */}
      <Box
        sx={{
          flex: { md: '1 1 50%' },
          py: { xs: 6, md: 10 },
          pl: { xs: 3, sm: 4 },
          pr: { xs: 3, sm: 5, md: 6 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Stack gap={2} sx={{ maxWidth: 300, textAlign: 'right', pr: { xs: 0, md: 6 } }}>
          <Typography variant="h4" component="h2">
            {productAPISection.header ?? 'AI Researcher at Scale with Maven API/MCP'}
          </Typography>
          <Typography variant="body1" component="p">
            {productAPISection.subtitle ?? 'Plug into industry-leading sports intelligence directly into your product stack'}
          </Typography>
        </Stack>
      </Box>
    </Box>
  )
}
