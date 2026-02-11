import { Box, Container, Stack } from '@mui/material'
import { HeroBanner } from './sections/HeroBanner'
import { LeaguesRow } from './sections/LeaguesRow'
import { CompareToCompetitorsSection } from './sections/CompareToCompetitorsSection'
import { ProductUISection } from './sections/ProductUISection'
import { ProductUIUsers } from './sections/ProductUIUsers'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { ProductAPISection } from './sections/ProductAPISection'
import { ProductAPIUsecasesSection } from './sections/ProductAPIUsecasesSection'
import { VideoSection } from './sections/VideoSection'
import { Footer } from '../../components/Footer'

function Homepage() {
  return (
    <Box sx={{ bgcolor: 'background.lighter', minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Stack
          spacing={0}
          sx={{ gap: { xs: 10, md: 20 } }}
        >
          <Stack spacing={5}>
            <HeroBanner />
            <LeaguesRow />
          </Stack>
          <CompareToCompetitorsSection />
          <Stack spacing={0}>
            <ProductUISection />
            <ProductUIUsers />
          </Stack>
          <TestimonialsSection />
          <Stack spacing={0}>
            <ProductAPISection />
            <ProductAPIUsecasesSection />
          </Stack>
          <VideoSection />
        </Stack>
      </Container>
      <Footer />
    </Box>
  )
}

export default Homepage
