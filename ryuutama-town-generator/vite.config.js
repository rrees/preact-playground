import { defineConfig } from 'vite';

export default defineConfig({
	oxc: {
		jsx: {
			runtime: 'automatic',
			importSource: 'preact',
		},
	},
	optimizeDeps: {
		rolldownOptions: {
			transform: {
				jsx: {
					runtime: 'automatic',
					importSource: 'preact',
				},
			},
		},
	},
});
