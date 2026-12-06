import { TextField } from '@mui/material';

export default function FormField({ name, label, value, onChange, error, hint, ...props }) {
  return <TextField {...props} fullWidth id={'order-' + name} name={name} label={label}
    value={value} onChange={onChange} error={Boolean(error)} helperText={error || hint} />;
}
