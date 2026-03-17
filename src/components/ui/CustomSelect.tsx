import {
  Checkbox,
  FormControl,
  FormHelperText,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  SelectProps,
  useTheme
} from '@mui/material'
import { useState } from 'react'

interface CustomSelectTypes extends Omit<SelectProps, 'value' | 'onChange'> {
  label?: string
  name: string
  listItems: any[]
  value: string[] | string
  onChange: any
  helperText?: string
  validateSubmit?: boolean
  itemName?: string
  itemValue?: string
}

export const CustomSelectMultiple = ({ name, label, listItems, value, onChange }: CustomSelectTypes) => {
  const theme = useTheme()
  return (
    <FormControl
      size="small"
      sx={{
        width: '100%',
        background: theme.palette.common.white,
        borderRadius: theme.spacing(0.5)
      }}
    >
      <InputLabel id="multiple-checkbox-label">{label}</InputLabel>
      <Select
        labelId="multiple-checkbox-label"
        id="multiple-checkbox"
        multiple
        name={name}
        value={value}
        onChange={onChange}
        // @ts-ignore eslint-disable-next-line
        renderValue={(selected) => selected.join(', ')}
        input={<OutlinedInput label={label} />}
        sx={{
          minWidth: 150,
          backgroundColor: theme.palette.common.white,
          '& .MuiSelect-select': { padding: '14px' }
        }}
      >
        {listItems.map((type: any) => (
          <MenuItem key={type} value={type}>
            <Checkbox checked={value.indexOf(type) > -1} />
            <ListItemText primary={type} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}

export const CustomSelect = ({
  label,
  listItems,
  value,
  onChange,
  name,
  helperText,
  required,
  validateSubmit,
  ...rest
}: CustomSelectTypes) => {
  const [touched, setTouched] = useState(false)
  const onChangeCustom = (e: any) => {
    setTouched(true)
    onChange(e)
  }
  const requiredCondition = (touched || validateSubmit) && !value && required
  return (
    <FormControl size="small" sx={{ width: '100%', marginBottom: '16px' }} error={requiredCondition}>
      <InputLabel id="select-label">{label}</InputLabel>
      <Select
        id="multiple-checkbox"
        displayEmpty
        value={value}
        onChange={onChangeCustom}
        name={name}
        label={label}
        labelId="select-label"
        {...rest}
        sx={{
          color: '#000'
        }}
      >
        <MenuItem value="" disabled sx={{ color: '#000' }}>
          {label ? '' : 'Choose one option'}
        </MenuItem>
        {listItems.map((type: any, i: number) => (
          <MenuItem key={i} value={type} sx={{ textTransform: 'capitalize', color: '#000' }}>
            {type}
          </MenuItem>
        ))}
      </Select>
      {(helperText || requiredCondition) && <FormHelperText>{requiredCondition ? '* Required' : helperText}</FormHelperText>}
    </FormControl>
  )
}
export const CustomSelectObject = ({
  label,
  listItems,
  value,
  onChange,
  name,
  helperText,
  itemName = 'name',
  itemValue = 'value' as string,
  ...rest
}: CustomSelectTypes) => {
  return (
    <FormControl size="small" sx={{ width: '100%', marginBottom: '16px', color: '#000' }}>
      <InputLabel id="select-label">{label}</InputLabel>
      <Select
        id="CustomSelectObject"
        displayEmpty
        value={value}
        onChange={onChange}
        name={name}
        label={label}
        labelId="select-label"
        {...rest}
        sx={{
          color: '#000'
        }}
      >
        <MenuItem value="" disabled>
          {label ? '' : 'Choose one option'}
        </MenuItem>
        {listItems.map((type: any, i: number) => (
          <MenuItem key={i} value={type[itemValue]} sx={{ textTransform: 'capitalize', color: '#000' }}>
            {type[itemName]}
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  )
}
