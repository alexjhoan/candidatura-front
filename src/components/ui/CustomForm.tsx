import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'

// important: en la funcion del input en la parte de
// validate: () => item.validate(form[(child as React.ReactElement<any>).props.name])
// le estoy pasando al padre el value como propiedad interna (no estoy seguro aun como funciona), pero con esto
// en el custumInput del padre puedo hacer las validaciones necesarias usando el value

interface CustomFormProps {
  onSubmit: (data: any) => Promise<any> // La función que se llamará al enviar
  children: React.ReactNode // Inputs pasados como hijos
  isLoading?: boolean // Propiedad para mostrar el estado de carga
  onCancel?: () => void // Función a ejecutar al cancelar
}

const CustomForm: React.FC<CustomFormProps> = ({ onSubmit, children, isLoading, onCancel }) => {
  const [form, setForm] = useState<any>({})
  const [clickSubmit, setClickSubmit] = useState(0)
  const [loadComponent, setLoadComponent] = useState(0)
  const [fieldsWithError, setFieldsWithError] = useState(0)
  const [validateInputs, setValidateInputs] = useState(false)

  useEffect(() => {
    if (loadComponent > 0 && clickSubmit > 0) {
      const getAll = document.querySelectorAll('.textField-required.Mui-error')
      setFieldsWithError(getAll.length)
      if (getAll.length === 0) {
        handleSubmit()
      }
    }
    setLoadComponent(loadComponent + 1)
  }, [clickSubmit])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setForm((prev: any) => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    setValidateInputs(true)
    setClickSubmit((prev) => prev + 1)
  }

  const handleSubmit = async () => {
    await onSubmit(form)
  }

  return (
    <Box
      component="form"
      onSubmit={(event) => {
        event.preventDefault()
        validateForm()
      }}
    >
      {React.Children.map(children, (child) =>
        React.cloneElement(child as React.ReactElement<any>, {
          onChange: handleChange,
          validateSubmit: validateInputs,
          disabled: isLoading,
          value: form[(child as React.ReactElement<any>).props.name] || '',
          ...((child as React.ReactElement<any>).props.validation
            ? {
                validation: (child as React.ReactElement<any>).props.validation.map((item: any) => ({
                  validate: () => item.validate(form[(child as React.ReactElement<any>).props.name]),
                  msg: item.msg
                }))
              }
            : {})
        })
      )}
      {fieldsWithError > 0 && (
        <Typography variant="body2" color="error" mb={3}>
          Some fields have errors. Please fix them before submitting.
        </Typography>
      )}
      <Stack direction="row" justifyContent={onCancel ? 'flex-end' : 'center'} alignItems="center" spacing={2} mb={2}>
        {onCancel && (
          <Button variant="outlined" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="contained" disabled={isLoading}>
          {isLoading ? <CircularProgress size={24} /> : 'Submit'}
        </Button>
      </Stack>
    </Box>
  )
}

export default CustomForm
