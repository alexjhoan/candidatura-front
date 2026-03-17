import { Typography } from '@mui/material'

interface TypographyMoneyProps extends React.ComponentProps<typeof Typography> {
  prefix?: string
  value: number | string
  suffix?: string
}

const TypographyMoney = ({ prefix = '', value, suffix = '', ...rest }: TypographyMoneyProps) => {
  return (
    <Typography sx={{ fontFamily: 'Courier' }} {...rest}>
      {`${prefix}${Number(value).toLocaleString('es-VE', { minimumFractionDigits: 0 })}${suffix}`}
    </Typography>
  )
}

export default TypographyMoney
