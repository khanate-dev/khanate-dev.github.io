import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
	site: 'https://khanate.pk',
	trailingSlash: 'always',
	// lossless: keeps the spaces between words and links that 'jsx' mode would drop
	compressHTML: true,
	integrations: [sitemap()],
	// no code blocks here, and Shiki's inline styles would need CSP exceptions
	markdown: { syntaxHighlight: false },

	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Glory',
			cssVariable: '--font-glory',
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{ weight: '100 800', style: 'normal', src: ['./src/assets/fonts/glory-latin.woff2'] },
					{ weight: '100 800', style: 'italic', src: ['./src/assets/fonts/glory-italic-latin.woff2'] },
				],
			},
		},
	],

	image: {
		// every <Image>/<Picture> gets a srcset and sizes; the CSS sizing lives with each component
		layout: 'constrained',
		responsiveStyles: false,
	},

	security: {
		// a <meta> CSP on every page, with hashes for the scripts and styles Astro emits
		csp: {
			directives: [
				"default-src 'self'",
				"img-src 'self' data:",
				"object-src 'none'",
				"base-uri 'none'",
				"form-action 'none'",
			],
			scriptDirective: {
				resources: ["'self'", "'inline-speculation-rules'"],
			},
		},
	},
});
