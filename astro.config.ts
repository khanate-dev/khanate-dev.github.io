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
			// downloaded from Google Fonts at build time and served from this site
			provider: fontProviders.google(),
			name: 'Glory',
			cssVariable: '--font-glory',
			weights: ['100 800'],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			// measured per weight and style in src/styles/font-fallbacks.css; Astro's generated one covers
			// only regular Arial, so bold and italic text (and devices without Arial) shifted when Glory loaded
			fallbacks: ['Glory Arial', 'Glory Roboto', 'Glory Noto', 'system-ui', 'sans-serif'],
			optimizedFallbacks: false,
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
