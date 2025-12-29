import React from 'react';
import { TextField, FormHelperText, FormControl, InputLabel, Select } from '@mui/material';

const FormInput = ({
  name,
  label,
  value,
  onChange,
  type = 'text',
  required = false,
  fullWidth = true,
  error = false,
  helperText = '',
  options = [],
  disabled = false,
  multiline = false,
  rows = 1,
  placeholder = '',
  ...props
}) => {
  // For select input
  if (type === 'select' && options.length > 0) {
    return (
      <FormControl fullWidth={fullWidth} required={required} error={error} disabled={disabled}>
        <InputLabel>{label}</InputLabel>
        <Select
          name={name}
          value={value}
          onChange={onChange}
          label={label}
          {...props}
        >
          {options}
        </Select>
        {helperText && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    );
  }

  // For text input and other types
  return (
    <TextField
      name={name}
      label={label}
      value={value}
      onChange={onChange}
      type={type}
      required={required}
      fullWidth={fullWidth}
      error={error}
      helperText={helperText}
      disabled={disabled}
      multiline={multiline}
      rows={rows}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default FormInput;
