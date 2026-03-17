import { Box, Button, styled } from '@mui/material'

interface ButtonProps {
  title: string
  sx?: object
}

const ButtonBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '.boton-cd-left': {
    borderRadius: '30px 0 0 30px',
    width: '70px',
    height: '50px',
    background: '#0edfe7'
  },
  '.boton-cd': {
    padding: '10px 30px 10px 0',
    position: 'relative',
    zIndex: 10,
    right: '40px',
    boxShadow: 'none'
  }
}))

export const ButtonCd = ({ title, sx }: ButtonProps) => {
  return (
    <ButtonBox>
      <Box className="boton-cd-left" />
      <Button sx={sx} variant="contained" className="boton-cd">
        {title}
      </Button>
    </ButtonBox>
  )
}
