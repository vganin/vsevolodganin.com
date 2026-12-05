import {createTheme} from '@mui/material/styles';
import {Inter} from 'next/font/google';

const inter = Inter({subsets: ['latin', 'cyrillic'], display: 'swap'});

const accent = '#E2645E';
const brand = '#A53030';
const background = '#0F0F12';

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
            paper: '#17171C',
        },
        text: {
            primary: '#EDEDF0',
            secondary: '#A1A1AA',
        },
        divider: 'rgba(255, 255, 255, 0.08)',
    },
    typography: {
        fontFamily: inter.style.fontFamily,
        h1: {fontWeight: 700, letterSpacing: '-0.03em'},
        h2: {fontWeight: 700, letterSpacing: '-0.02em'},
        h3: {fontWeight: 600, letterSpacing: '-0.02em'},
        overline: {fontWeight: 600, letterSpacing: '0.12em'},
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
                    backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(165, 48, 48, 0.18), transparent 70%)`,
                    backgroundAttachment: 'fixed',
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
