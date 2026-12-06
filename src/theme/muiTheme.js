import { createTheme } from '@mui/material/styles';

export function makeTheme(mode) {
  const dark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? '#bce6a0' : '#275b3f' },
      background: { default: dark ? '#161b18' : '#f6f7f3', paper: dark ? '#202722' : '#ffffff' },
      text: { primary: dark ? '#edf1e9' : '#19271f', secondary: dark ? '#b4c1b6' : '#505f54' }
    },
    shape: { borderRadius: 12 },
    typography: { fontFamily: '"Segoe UI", Arial, sans-serif', button: { textTransform: 'none', fontWeight: 650 } },
    components: { MuiButton: { defaultProps: { disableElevation: true } } }
  });
}
