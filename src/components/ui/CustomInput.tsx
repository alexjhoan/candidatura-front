import { ChangeEvent, useState } from 'react'
import { IconButton, InputAdornment, StandardTextFieldProps, TextField } from '@mui/material'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import { PatternFormat } from 'react-number-format'

interface validationTypes {
  validate: (value?: any) => boolean
  msg: string
}

export interface CustomInputTypes extends StandardTextFieldProps {
  validation?: validationTypes[]
  onlyNumber?: boolean
  maxLength?: number
  validateSubmit?: boolean
  mb?: number
}

export function isValidEmail(email: string) {
  if (!email) return false
  const atCount = (email.match(/@/g) || []).length
  if (atCount !== 1) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const CustomInput = ({
  label,
  name,
  value,
  variant,
  required,
  validation,
  type,
  multiline,
  helperText,
  onChange,
  maxLength,
  validateSubmit,
  mb,
  ...rest
}: CustomInputTypes) => {
  const [touched, setTouched] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const isNumber = () => type === 'number'

  const isEmptyString = (str: string) => {
    return str === ''
  }

  const stringIsOnlyDigits = (str: string) => {
    return /^[0-9]+([.])?([0-9]+)?$/.test(str)
  }

  const onChangeCustom = (e: ChangeEvent<HTMLInputElement>) => {
    setTouched(true)
    if (isNumber() && !isEmptyString(e.target.value) && !stringIsOnlyDigits(e.target.value)) return
    if (onChange) onChange(e)
  }

  const getMessageError = () => {
    if (validation) {
      for (const v of validation) {
        if (!v.validate()) return v.msg
      }
      return ''
    }
  }

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword)
  }

  // NOTES: aqui con validateSubmit se lo pasamos a los inputs que son requeridos con un estado dentro de mismo formulario en donde estamos llamando los datos y al darle submit el se encarga de mostrar los que no estan validados

  const requiredCondition = (touched || validateSubmit) && (!value || value === '(___) ___-____') && required
  const showCustomError = (touched || validateSubmit) && validation && !!getMessageError()
  const hasError = requiredCondition || showCustomError

  return (
    <>
      {type !== 'password' ? (
        <TextField
          style={mb !== undefined ? { marginBottom: mb } : { marginBottom: 16 }}
          size="small"
          error={hasError}
          helperText={requiredCondition ? '* Required' : showCustomError ? getMessageError() : helperText ?? ''}
          fullWidth
          variant={variant ? variant : 'outlined'}
          name={name}
          multiline={multiline}
          label={label}
          value={value}
          onChange={onChangeCustom}
          slotProps={{
            input: {
              className: required ? 'textField-required' : ''
            },
            htmlInput: {
              maxLength: maxLength,
              style: multiline
                ? {
                    backgroundColor: 'transparent',
                    borderRadius: 4,
                    margin: '-8px -14px',
                    padding: '8px 14px'
                  }
                : { backgroundColor: '#fff', borderRadius: 40 },
              autoComplete: 'off',
              form: {
                autoComplete: 'off'
              }
            }
          }}
          {...rest}
        />
      ) : (
        <TextField
          size="small"
          style={mb !== undefined ? { marginBottom: mb } : { marginBottom: 16 }}
          fullWidth
          error={hasError}
          helperText={requiredCondition ? 'Campo Requerido' : showCustomError ? getMessageError() : ''}
          variant={variant ? variant : 'outlined'}
          name={name}
          label={label}
          value={value}
          type={showPassword ? 'text' : 'password'}
          onChange={onChangeCustom}
          slotProps={{
            input: {
              sx: { paddingRight: 0 },
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleClickShowPassword} sx={{ backgroundColor: 'transparent' }}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }
          }}
          {...rest}
        />
      )}
    </>
  )
}

export default CustomInput

export const CustomInputPhone = ({ ...rest }) => {
  return <PatternFormat format="(###) ###-####" allowEmptyFormatting mask="_" customInput={CustomInput} type="tel" {...rest} />
}

interface TableCellEditableTypes extends CustomInputTypes {
  cellValue: any
  condition: boolean
}

export const TableCellEditable = ({ condition, cellValue, value, onChange, ...rest }: TableCellEditableTypes) => {
  return condition ? <CustomInput sx={{ maxWidth: 80 }} mb={0} value={value} onChange={onChange} {...rest} /> : cellValue
}
