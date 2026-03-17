import React, { useEffect, useState } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Button,
  Grid,
  TextField,
  InputAdornment,
  Alert,
  Stack
} from '@mui/material'
import { styled } from '@mui/material/styles'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppContext } from '@/context/AppContext'
import { apiPostAnalysis, apiGetSources } from '@/services/services'
import { Route1Data, AnalysisResult } from '@/types/types'
import { en } from '@/i18n/en'
import { es } from '@/i18n/es'
import LanguageIcon from '@mui/icons-material/Language'
import EditNoteIcon from '@mui/icons-material/EditNote'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import SearchIcon from '@mui/icons-material/Search'
import SpeedIcon from '@mui/icons-material/Speed'
import StorageIcon from '@mui/icons-material/Storage'
import TimerIcon from '@mui/icons-material/Timer'
import AltRouteIcon from '@mui/icons-material/AltRoute'
import Router from 'next/router'

type FlowView = 'SELECTION' | 'URL_INPUT' | 'ANALYZING' | 'RESULTS'

// Custom Styled Card to match design
const StyledCard = styled(Card)(({ theme }) => ({
  border: `2px solid ${theme.palette.divider}`,
  borderRadius: 16,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  boxShadow: 'none',
  position: 'relative',
  overflow: 'visible',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 8px 24px ${theme.palette.primary.main}30`,
    transform: 'translateY(-4px)'
  }
}))

const RecommendedBadge = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '-12px',
  left: '24px',
  background: theme.palette.primary.light || '#FCE7F3', // Light pink
  color: 'white',
  padding: '4px 12px',
  borderRadius: 16,
  fontSize: '0.75rem',
  fontWeight: 'bold',
  letterSpacing: '0.05em'
}))

const ResultMetric = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  padding: theme.spacing(),
  borderRadius: 12,
  textAlign: 'center',
  border: `1px solid ${theme.palette.divider}`,
  flex: 1
}))

const GradeCircle = styled(Box)(({ theme }) => ({
  width: 100,
  height: 100,
  borderRadius: '50%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  border: `6px solid ${theme.palette.success.main}`,
  margin: '0 auto 16px'
}))

export default function Option1Page() {
  const { language, setTheme, setProgress } = useAppContext()
  const t = language === 'en' ? en : es

  const [view, setView] = useState<FlowView>('SELECTION')
  const [data, setData] = useState<Route1Data[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null)
  const [url, setUrl] = useState('')
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)

  useEffect(() => {
    // Force Light Theme for Route 1
    setTheme('light')

    // Update progress based on view
    const progressMap: Record<FlowView, number> = {
      SELECTION: 40,
      URL_INPUT: 50,
      ANALYZING: 60,
      RESULTS: 80
    }
    setProgress(progressMap[view])

    if (view === 'SELECTION') {
      const loadData = async () => {
        setLoading(true)
        const res = await apiGetSources()
        if (res && res.body) {
          setData(res.body)
        }
        setLoading(false)
      }
      loadData()
    }
  }, [setTheme, setProgress, view])

  const handleSelectOption = (item: Route1Data) => {
    setSelectedOpt(item.id)
    if (item.sourceType === 'website') {
      setView('URL_INPUT')
    } else {
      Router.push('/option-2')
    }
  }

  const handleStartAnalysis = async () => {
    if (!url) return
    setView('ANALYZING')
    try {
      const result = await apiPostAnalysis()
      if (result && result.body) {
        setAnalysisResult(result.body)
        setView('RESULTS')
      } else {
        setView('URL_INPUT')
      }
    } catch (error) {
      setView('URL_INPUT')
    }
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 }
    },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.3 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  }

  if (loading && view === 'SELECTION') {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress color="primary" />
      </Box>
    )
  }

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', py: 4 }}>
      {/* Header Info (Visible in all views) */}
      <Box display="flex" alignItems="center" justifyContent="center" gap={1} mb={2}>
        <Box sx={{ bgcolor: 'primary.main', p: 1, borderRadius: 2, display: 'flex' }}>
          <EditNoteIcon sx={{ color: 'white' }} />
        </Box>
        <Typography variant="h6" fontWeight="bold">
          {t.brandDna}
        </Typography>
      </Box>
      <Box mb={6} sx={{ width: '100%', position: 'relative', display: 'flex', alignItems: 'center' }}>
        <Typography variant="overline" color="text.secondary" sx={{ flexShrink: 0, fontWeight: 700 }}>
          {t.step2of5}
        </Typography>
        <Box sx={{ flexGrow: 1, height: 4, bgcolor: 'divider', mx: 2, borderRadius: 2, position: 'relative' }}>
          <Box
            sx={{
              width: `${view === 'RESULTS' ? 80 : view === 'ANALYZING' ? 60 : view === 'URL_INPUT' ? 50 : 40}%`,
              height: '100%',
              bgcolor: 'primary.main',
              borderRadius: 2,
              transition: 'width 0.5s ease'
            }}
          />
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
          {t.brandAnalysisSetup}
        </Typography>
      </Box>

      <AnimatePresence mode="wait">
        {view === 'SELECTION' && (
          <motion.div key="selection" variants={containerVariants} initial="hidden" animate="visible" exit="exit">
            <Typography variant="h3" fontWeight={800} gutterBottom align="center">
              {t.chooseDataSource}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" mb={6} align="center">
              {t.chooseDataSourceDesc}
            </Typography>

            <Grid container spacing={4} justifyContent="center">
              {data.map((item) => (
                <Grid key={item.id} size={{ xs: 12, md: 6 }} sx={{ display: 'flex' }}>
                  <StyledCard onClick={() => handleSelectOption(item)}>
                    {item.recommended && <RecommendedBadge>{t.recommended}</RecommendedBadge>}
                    <Box
                      sx={{
                        bgcolor: 'background.default',
                        height: 180,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        p: 2,
                        borderRadius: 16
                      }}
                    >
                      {item.sourceType === 'website' ? (
                        <LanguageIcon color="primary" sx={{ fontSize: 64 }} />
                      ) : (
                        <EditNoteIcon color="action" sx={{ fontSize: 64 }} />
                      )}
                    </Box>
                    <CardContent sx={{ pt: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <Typography variant="h6" fontWeight="bold" gutterBottom>
                        {item.sourceType === 'website' ? t.analyzeWebsite : t.manualInput}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" mb={3} sx={{ flexGrow: 1 }}>
                        {item.sourceType === 'website' ? t.analyzeWebsiteDesc : t.manualInputDesc}
                      </Typography>
                      <Button
                        variant="outlined"
                        color="inherit"
                        fullWidth
                        onClick={() => Router.push('/option-2')}
                        endIcon={<ArrowForwardIcon />}
                        sx={{ borderRadius: 3, py: 1.5, borderColor: 'divider' }}
                      >
                        {t.selectOption}
                      </Button>
                    </CardContent>
                  </StyledCard>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        )}

        {view === 'URL_INPUT' && (
          <motion.div key="url_input" variants={containerVariants} initial="hidden" animate="visible" exit="exit">
            <Box sx={{ textAlign: 'center', maxWidth: 600, mx: 'auto' }}>
              <Typography variant="h3" fontWeight={800} gutterBottom>
                {t.analyzeWebsite}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" mb={6}>
                {t.analyzeWebsiteDesc}
              </Typography>

              <TextField
                fullWidth
                label={t.enterUrl}
                variant="outlined"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="primary" />
                    </InputAdornment>
                  )
                }}
                sx={{ mb: 4, '& .MuiOutlinedInput-root': { borderRadius: 4 } }}
              />

              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={handleStartAnalysis}
                disabled={!url}
                sx={{ py: 2, borderRadius: 4, fontSize: '1.1rem', fontWeight: 'bold', boxShadow: 3 }}
              >
                {t.startAnalysis}
              </Button>

              <Button variant="text" color="inherit" onClick={() => setView('SELECTION')} sx={{ mt: 2 }}>
                Back
              </Button>
            </Box>
          </motion.div>
        )}

        {view === 'ANALYZING' && (
          <motion.div key="analyzing" variants={containerVariants} initial="hidden" animate="visible" exit="exit">
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <CircularProgress size={80} thickness={4} sx={{ mb: 4 }} />
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                {t.analyzing}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Please wait while we extract brand DNA from <strong>{url}</strong>
              </Typography>
            </Box>
          </motion.div>
        )}

        {view === 'RESULTS' && analysisResult && (
          <motion.div key="results" variants={containerVariants} initial="hidden" animate="visible" exit="exit">
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" fontWeight={800} gutterBottom>
                {t.analysisResult}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" mb={6}>
                Findings for <strong>{url}</strong>
              </Typography>

              <Card
                sx={{
                  p: 4,
                  borderRadius: 6,
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                  mb: 6
                }}
              >
                <Grid container spacing={4} alignItems="center">
                  <Grid size={{ xs: 12, md: 4 }}>
                    <GradeCircle>
                      <Typography variant="h2" fontWeight="900" color="success.main" mb={-1.5}>
                        {analysisResult.performanceGrade.grade}
                      </Typography>
                      <Typography variant="h6" fontWeight="600" color="text.secondary">
                        {analysisResult.performanceGrade.score}
                      </Typography>
                    </GradeCircle>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {t.perfGrade}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, md: 8 }}>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ height: '100%' }}>
                      <ResultMetric>
                        <StorageIcon color="primary" sx={{ mb: 1 }} />
                        <Typography variant="h5" fontWeight="bold">
                          {analysisResult.pageSize}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t.pageSize}
                        </Typography>
                      </ResultMetric>
                      <ResultMetric>
                        <TimerIcon color="primary" sx={{ mb: 1 }} />
                        <Typography variant="h5" fontWeight="bold">
                          {analysisResult.loadTime}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t.loadTime}
                        </Typography>
                      </ResultMetric>
                      <ResultMetric>
                        <AltRouteIcon color="primary" sx={{ mb: 1 }} />
                        <Typography variant="h5" fontWeight="bold">
                          {analysisResult.requests}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t.requests}
                        </Typography>
                      </ResultMetric>
                    </Stack>
                  </Grid>
                </Grid>
              </Card>

              <Button
                variant="contained"
                size="large"
                onClick={() => Router.reload()}
                sx={{ py: 2, px: 8, borderRadius: 4, fontSize: '1.1rem', fontWeight: 'bold' }}
              >
                {t.finishAnalysis}
              </Button>
            </Box>
          </motion.div>
        )}
      </AnimatePresence>

      {view === 'SELECTION' && (
        <Typography variant="body2" color="text.secondary" mt={8} align="center">
          {t.contactConsultants}
        </Typography>
      )}
    </Box>
  )
}
