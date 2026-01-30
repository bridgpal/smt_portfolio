import defaultTheme from 'tailwindcss/defaultTheme';

module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,json,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				// Neo-Brutalist Editorial Palette
				obsidian: '#0d0d0d',
				charcoal: '#1a1a1a',
				graphite: '#2d2d2d',
				smoke: '#404040',
				silver: '#8a8a8a',
				cream: '#f5f0e8',
				ivory: '#faf8f5',
				coral: '#e85d4c',
				terracotta: '#d4523e',
				rust: '#c44536',
				amber: '#f4a261',
				sage: '#87a878',
				// Legacy mappings for compatibility
				primaryGray: '#1a1a1a',
				secondaryGray: '#404040',
				primaryTeal: '#e85d4c',
				primaryBlue: '#f4a261',
				primaryWhite: '#f5f0e8',
				default: 'var(--aw-color-text-default)',
				muted: 'var(--aw-color-text-muted)',
			},
			fontFamily: {
				display: ['Clash Display', 'var(--aw-font-heading)', ...defaultTheme.fontFamily.sans],
				sans: ['Satoshi', 'var(--aw-font-sans)', ...defaultTheme.fontFamily.sans],
				serif: ['var(--aw-font-serif, ui-serif)', ...defaultTheme.fontFamily.serif],
				heading: ['Clash Display', 'var(--aw-font-heading)', ...defaultTheme.fontFamily.sans],
				thin: ['Satoshi', ...defaultTheme.fontFamily.sans],
				mono: ['JetBrains Mono', ...defaultTheme.fontFamily.mono],
			},
			boxShadow: {
				'brutal': '4px 4px 0px 0px rgba(232, 93, 76, 1)',
				'brutal-sm': '2px 2px 0px 0px rgba(232, 93, 76, 1)',
				'brutal-lg': '8px 8px 0px 0px rgba(232, 93, 76, 1)',
				'brutal-cream': '4px 4px 0px 0px rgba(245, 240, 232, 0.3)',
				'glow': '0 0 40px rgba(232, 93, 76, 0.15)',
			},
			animation: {
				'fade-up': 'fadeUp 0.6s ease-out forwards',
				'fade-in': 'fadeIn 0.8s ease-out forwards',
				'slide-in': 'slideIn 0.5s ease-out forwards',
				'scale-in': 'scaleIn 0.4s ease-out forwards',
				'float': 'float 6s ease-in-out infinite',
				'grain': 'grain 8s steps(10) infinite',
			},
			keyframes: {
				fadeUp: {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				fadeIn: {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
				slideIn: {
					'0%': { opacity: '0', transform: 'translateX(-20px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' },
				},
				scaleIn: {
					'0%': { opacity: '0', transform: 'scale(0.95)' },
					'100%': { opacity: '1', transform: 'scale(1)' },
				},
				float: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' },
				},
				grain: {
					'0%, 100%': { transform: 'translate(0, 0)' },
					'10%': { transform: 'translate(-5%, -10%)' },
					'20%': { transform: 'translate(-15%, 5%)' },
					'30%': { transform: 'translate(7%, -25%)' },
					'40%': { transform: 'translate(-5%, 25%)' },
					'50%': { transform: 'translate(-15%, 10%)' },
					'60%': { transform: 'translate(15%, 0%)' },
					'70%': { transform: 'translate(0%, 15%)' },
					'80%': { transform: 'translate(3%, 35%)' },
					'90%': { transform: 'translate(-10%, 10%)' },
				},
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-editorial': 'linear-gradient(135deg, var(--tw-gradient-stops))',
			},
		},
	},
	darkMode: 'class',
};
