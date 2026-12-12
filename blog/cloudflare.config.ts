import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'blog',
		compatibilityDate: '2026-12-12',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint: '@astrojs/cloudflare/entrypoints/server',
		observability: {
			enabled: true,
		},
	},
});
