export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#E8F0D8',
                    100: '#E8F0D8',
                    200: '#D8E3C9',
                    300: '#D8E3C9',
                    400: '#86A943',
                    500: '#476B49',
                    600: '#476B49',
                    700: '#1F3B2E',
                    800: '#1F3B2E',
                    900: '#1F3B2E'
                },
                leaf: {
                    50: '#E8F0D8',
                    100: '#E8F0D8',
                    200: '#D8E3C9',
                    300: '#D8E3C9',
                    400: '#476B49',
                    500: '#476B49',
                    600: '#1F3B2E',
                    700: '#1F3B2E',
                    800: '#1F3B2E',
                    900: '#1F3B2E'
                },
                cream: '#FFFDF8'
            },
            boxShadow: {
                soft: '0 20px 60px rgba(31, 59, 46, 0.10)',
                lift: '0 14px 40px rgba(31, 59, 46, 0.14)'
            },
            backgroundImage: {
                'hero-glow': 'radial-gradient(circle at top left, rgba(232, 240, 216, 0.20), transparent 42%), radial-gradient(circle at 80% 10%, rgba(71, 107, 73, 0.18), transparent 30%)',
                'mesh': 'linear-gradient(rgba(31,59,46,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(31,59,46,0.04) 1px, transparent 1px)'
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-8px)' }
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' }
                }
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
                shimmer: 'shimmer 2s linear infinite'
            },
            fontFamily: {
                sans: ['Manrope', 'system-ui', 'sans-serif'],
                display: ['Fraunces', 'serif']
            }
        }
    },
    plugins: []
};
