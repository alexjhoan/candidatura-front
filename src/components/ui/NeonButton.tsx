import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

const rgbAnimation = keyframes`
  0% { border-color: #ff0000; box-shadow: 0 0 10px #ff0000; }
  33% { border-color: #00ff00; box-shadow: 0 0 10px #00ff00; }
  66% { border-color: #0000ff; box-shadow: 0 0 10px #0000ff; }
  100% { border-color: #ff0000; box-shadow: 0 0 10px #ff0000; }
`;

const StyledNeonButton = styled(Button)(({ theme }) => ({
  position: 'relative',
  background: 'transparent',
  color: theme.palette.text.primary,
  border: '2px solid transparent',
  borderRadius: '8px',
  padding: '12px 24px',
  fontWeight: 'bold',
  textTransform: 'none',
  fontSize: '1.2rem',
  transition: 'all 0.3s ease',
  backgroundColor: theme.palette.mode === 'dark' ? '#111' : '#fff',
  animation: `${rgbAnimation} 4s linear infinite`,
  overflow: 'hidden',
  '&:hover': {
    backgroundColor: theme.palette.mode === 'dark' ? '#222' : '#f5f5f5',
    transform: 'scale(1.05)',
  },
  '&:active': {
    transform: 'scale(0.95)',
  }
}));

interface NeonButtonProps extends ButtonProps {
  children: React.ReactNode;
}

export const NeonButton: React.FC<NeonButtonProps> = ({ children, ...props }) => {
  return (
    <StyledNeonButton {...props}>
      {children}
    </StyledNeonButton>
  );
};
