// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    site: 'https://conversejs.org',
    base: '/manual/',
    integrations: [
        starlight({
            title: 'Converse User Manual',
            logo: {
                src: './src/assets/logo.svg',
            },
            components: {
                Footer: './src/components/Footer.astro',
                Hero: './src/components/Hero.astro',
            },
            social: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/conversejs/user-manual' },
            ],
            editLink: {
                baseUrl: 'https://github.com/conversejs/user-manual/edit/master/',
            },
            sidebar: [
                {
                    label: 'Getting Started',
                    items: [
                        { label: 'Access the Chat', slug: 'access-the-chat' },
                        { label: 'Logging In', slug: 'logging-in' },
                        { label: 'Sending Your First Message', slug: 'first-message' },
                    ],
                },
                {
                    label: 'Chat Basics',
                    items: [
                        { label: 'Sending Messages', slug: 'sending-messages' },
                        { label: 'View Conversations', slug: 'reading-conversations' },
                    ],
                },
                {
                    label: 'Contacts',
                    items: [
                        { label: 'Managing Contacts', slug: 'contacts' },
                    ],
                },
            ],
        }),
    ],
});
