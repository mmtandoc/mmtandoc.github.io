// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
    site: 'https://mmtandoc.github.io',
    integrations: [
        icon({
            iconDir: 'src/assets',
            include: {
                'simple-icons': ['github', 'linkedin'],
                lucide: ['mail'],
            },
        }),
    ],
});
