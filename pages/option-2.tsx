import React, { useEffect, useState } from 'react'
import { Box, Typography, Card, CardContent, CircularProgress, Chip, Stack, Button } from '@mui/material'
import { styled } from '@mui/material/styles'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppContext } from '@/context/AppContext'
import { apiGetQuestions } from '@/services/services'
import { Route2Question } from '@/types/types'
import { en } from '@/i18n/en'
import { es } from '@/i18n/es'
import { useRouter } from 'next/router'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import HomeIcon from '@mui/icons-material/Home'

type ViewState = 'QUESTIONNAIRE' | 'ANALYZING' | 'SUCCESS'

const QuestionCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 16,
  marginBottom: theme.spacing(3),
  overflow: 'visible',
  transition: 'all 0.3s ease'
}))

const StyledChip = styled(Chip)(({ theme }) => ({
  borderRadius: 24,
  padding: '8px 4px',
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: 'transparent',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: `${theme.palette.primary.main}20`,
    borderColor: theme.palette.primary.main
  },
  '&.MuiChip-filled': {
    backgroundColor: `${theme.palette.primary.main}30`,
    borderColor: theme.palette.primary.main,
    color: theme.palette.text.primary
  }
}))

const StepNumber = styled(Box)(({ theme }) => ({
  backgroundColor: `${theme.palette.primary.main}30`,
  color: theme.palette.primary.main,
  borderRadius: '20px',
  padding: '4px 12px',
  display: 'inline-flex',
  fontSize: '0.875rem',
  fontWeight: 'bold',
  marginBottom: theme.spacing(2)
}))

export default function Option2Page() {
  const router = useRouter()
  const { language, setTheme, setProgress } = useAppContext()
  const t = language === 'en' ? en : es

  const [view, setView] = useState<ViewState>('QUESTIONNAIRE')
  const [questions, setQuestions] = useState<Route2Question[]>([])
  const [loading, setLoading] = useState(true)
  const [selections, setSelections] = useState<Record<string, string>>({})

  useEffect(() => {
    setTheme('dark')
    setProgress(60)

    const loadData = async () => {
      setLoading(true)
      const res = await apiGetQuestions()
      if (res && res.body) {
        setQuestions(res.body)
      }
      setLoading(false)
    }
    loadData()
  }, [setTheme, setProgress])

  const handleSelect = (qId: string, optId: string) => {
    const newSelections = { ...selections, [qId]: optId }
    setSelections(newSelections)

    // If all questions are answered, trigger analysis
    if (Object.keys(newSelections).length === questions.length) {
      triggerAnalysis()
    }
  }

  const triggerAnalysis = () => {
    setView('ANALYZING')
    setProgress(80)
    setTimeout(() => {
      setView('SUCCESS')
      setProgress(100)
    }, 2000)
  }

  const isQuestionLocked = (index: number) => {
    if (index === 0) return false
    const prevQuestionId = questions[index - 1]?.id
    return !selections[prevQuestionId]
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  }

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress color="primary" />
      </Box>
    )
  }

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', py: 4 }}>
      <AnimatePresence mode="wait">
        {view === 'QUESTIONNAIRE' && (
          <motion.div key="questions" variants={containerVariants} initial="hidden" animate="visible" exit="exit">
            {questions.map((q, index) => {
              const locked = isQuestionLocked(index)
              const completed = !!selections[q.id]

              return (
                <motion.div key={q.id} variants={itemVariants}>
                  <QuestionCard
                    sx={{
                      borderColor: completed ? 'primary.main' : 'divider',
                      opacity: locked ? 0.5 : 1,
                      pointerEvents: locked ? 'none' : 'auto',
                      filter: locked ? 'grayscale(0.5)' : 'none'
                    }}
                  >
                    <CardContent sx={{ p: 4, position: 'relative' }}>
                      <Box sx={{ position: 'absolute', top: 24, right: 24 }}>
                        <CheckCircleIcon
                          color={completed ? 'primary' : 'disabled'}
                          sx={{ opacity: completed ? 1 : 0.3, fontSize: 32 }}
                        />
                      </Box>

                      <StepNumber>{String(index + 1).padStart(2, '0')}</StepNumber>

                      <Typography variant="h5" fontWeight="bold" gutterBottom>
                        {t[q.questionKey as keyof typeof t]}
                      </Typography>

                      <Typography variant="body1" color="text.secondary" mb={4}>
                        {t[q.descKey as keyof typeof t]}
                      </Typography>

                      <Stack direction="row" flexWrap="wrap" gap={2}>
                        {q.options.map((opt) => {
                          const isSelected = selections[q.id] === opt.id
                          return (
                            <StyledChip
                              key={opt.id}
                              label={t[opt.labelKey as keyof typeof t]}
                              onClick={() => handleSelect(q.id, opt.id)}
                              variant={isSelected ? 'filled' : 'outlined'}
                              clickable
                            />
                          )
                        })}
                      </Stack>
                    </CardContent>
                  </QuestionCard>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {view === 'ANALYZING' && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            style={{ textAlign: 'center', padding: '100px 0' }}
          >
            <CircularProgress size={80} thickness={4} color="primary" sx={{ mb: 4 }} />
            <Typography variant="h4" fontWeight="bold">
              {t.analyzingQuestions}
            </Typography>
          </motion.div>
        )}

        {view === 'SUCCESS' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', padding: '100px 0' }}
          >
            <Box
              sx={{
                width: 120,
                height: 120,
                bgcolor: 'primary.main',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 4,
                boxShadow: '0 0 40px rgba(16, 185, 129, 0.4)'
              }}
            >
              <CheckCircleIcon sx={{ fontSize: 80, color: 'white' }} />
            </Box>

            <Typography variant="h3" fontWeight="bold" gutterBottom>
              {t.answersSent}
            </Typography>

            <Typography variant="h6" color="text.secondary" mb={6}>
              {t.chooseDataSourceDesc /* Reusing a relevant desc */}
            </Typography>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => router.push('/')}
                startIcon={<HomeIcon />}
                sx={{
                  py: 2,
                  px: 6,
                  borderRadius: '16px',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  background: 'linear-gradient(45deg, #10B981, #059669)',
                  boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)'
                }}
              >
                {t.goToHome}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  )
}
