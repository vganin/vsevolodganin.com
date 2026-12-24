import {createTheme} from '@mui/material/styles';

const accent = '#E2645E';
const brand = '#A53030';
const background = '#150A0A';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: accent,
            dark: brand,
        },
        secondary: {
            main: accent,
            dark: brand,
        },
        background: {
            default: background,
            paper: '#2A1210',
        },
        text: {
            primary: '#EDEDF0',
            secondary: '#D8C3C1',
        },
        divider: 'rgba(255, 255, 255, 0.08)',
    },
    typography: {
        fontFamily: "'Inter Variable', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        h1: {fontWeight: 700, letterSpacing: '-0.03em'},
        h2: {fontWeight: 700, letterSpacing: '-0.02em'},
        h3: {fontWeight: 600, letterSpacing: '-0.02em'},
        button: {textTransform: 'none', fontWeight: 600},
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundColor: background,
                    WebkitFontSmoothing: 'antialiased',
                },
                '::selection': {
                    backgroundColor: brand,
                    color: '#FFFFFF',
                },
            },
        },
    },
});

export {background};
export default theme;
