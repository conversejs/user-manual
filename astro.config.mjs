// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

/**
 * Rehype plugin that opens external HTTP(S) links in a new tab while keeping
 * internal `/manual/...` and anchor links in the same tab.
 */
function rehypeExternalLinks() {
    /** @param {any} node */
    function visit(node) {
        if (
            node?.type === 'element' &&
            node.tagName === 'a' &&
            typeof node.properties?.href === 'string' &&
            /^https?:\/\//.test(node.properties.href)
        ) {
            node.properties.target = '_blank';
            node.properties.rel = 'noopener noreferrer';
        }
        if (Array.isArray(node?.children)) {
            for (const child of node.children) {
                visit(child);
            }
        }
    }
    return /** @param {any} tree */ (tree) => visit(tree);
}

// https://astro.build/config
export default defineConfig({
    site: 'https://conversejs.org',
    base: '/manual/',
    markdown: {
        rehypePlugins: [rehypeExternalLinks],
    },
    integrations: [
        starlight({
            title: 'Converse User Manual',
            customCss: ['./src/styles/custom.css'],
            logo: {
                src: './src/assets/logo.svg',
            },
            components: {
                EditLink: './src/components/EditLink.astro',
                Footer: './src/components/Footer.astro',
                Hero: './src/components/Hero.astro',
                SocialIcons: './src/components/SocialIcons.astro',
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
