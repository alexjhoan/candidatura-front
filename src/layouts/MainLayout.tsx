import React, { ReactNode } from 'react'
import { useAppContext } from '../context/AppContext'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { CssBaseline, Box, Button, Typography, Switch, FormControlLabel } from '@mui/material'
import { en } from '../i18n/en'
import { es } from '../i18n/es'
import { ChevronLeft } from '@mui/icons-material'
import Router, { useRouter } from 'next/router'

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#D81E5B' // Fuchsia
    },
    background: {
      default: '#F9FAFB',
      paper: '#FFFFFF'
    },
    text: {
      primary: '#111827',
      secondary: '#6B7280'
    }
  },
  typography: {
    fontFamily: ['Inter', 'Saira', 'Helvetica', 'Arial'].join(',')
  }
})

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#10B981' // Emerald Green
    },
    background: {
      default: '#181A1B',
      paper: '#242526'
    },
    text: {
      primary: '#F9FAFB',
      secondary: '#9CA3AF'
    }
  },
  typography: {
    fontFamily: ['Inter', 'Saira', 'Helvetica', 'Arial'].join(',')
  }
})

interface MainLayoutProps {
  children: ReactNode
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { language, theme, setLanguage, setTheme } = useAppContext()
  const t = language === 'en' ? en : es
  const router = useRouter()

  const currentTheme = theme === 'light' ? lightTheme : darkTheme

  const handleLanguageToggle = () => {
    setLanguage(language === 'en' ? 'es' : 'en')
  }

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Header Options (Dev Testing) */}

        <Box
          sx={{
            p: 2,
            display: 'flex',
            justifyContent: router.pathname === '/' ? 'flex-end' : 'space-between',
            gap: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper'
          }}
        >
          {router.pathname !== '/' && (
            <Button variant="outlined" color="primary" onClick={() => router.push('/')}>
              <ChevronLeft />
            </Button>
          )}
          <Box>
            <FormControlLabel
              control={<Switch checked={language === 'en'} onChange={handleLanguageToggle} />}
              label={language === 'en' ? 'English' : 'Spanish'}
            />
            <FormControlLabel
              control={<Switch checked={theme === 'dark'} onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')} />}
              label={theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            />
          </Box>
        </Box>

        {/* Main Content */}
        <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>{children}</Box>
      </Box>
    </ThemeProvider>
  )
}
