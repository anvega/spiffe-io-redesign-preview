import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://spiffe.io',
  integrations: [
    starlight({
      title: 'SPIFFE Documentation',
      description: 'Documentation for the SPIFFE workload identity standard, SPIRE, and SPIFFE-compatible integration patterns.',
      customCss: ['./src/styles/starlight.css'],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/spiffe' },
        { icon: 'slack', label: 'Slack', href: 'https://slack.spiffe.io/' },
        { icon: 'stackOverflow', label: 'Stack Overflow', href: 'https://stackoverflow.com/questions/tagged/spiffe' },
      ],
      sidebar: [
        {
          label: 'SPIFFE Standard',
          items: [
            { label: 'Overview', slug: 'docs/spiffe/overview' },
            { label: 'Concepts', slug: 'docs/spiffe/concepts' },
            { label: 'Use Cases', items: [{ autogenerate: { directory: 'docs/spiffe/use-cases' } }] },
            { label: 'Get Involved', slug: 'docs/spiffe/get-involved' },
          ],
        },
        {
          label: 'SPIRE Implementation',
          items: [
            { label: 'Concepts', slug: 'docs/spire/concepts' },
            { label: 'SPIRE Use Cases', slug: 'docs/spire/use-cases' },
            { label: 'Try SPIRE', items: [{ autogenerate: { directory: 'docs/try' } }] },
            { label: 'Plan', items: [{ autogenerate: { directory: 'docs/planning' } }] },
            { label: 'Deploy', items: [{ autogenerate: { directory: 'docs/deploying' } }] },
            { label: 'Maintain', items: [{ autogenerate: { directory: 'docs/maintenance' } }] },
          ],
        },
        {
          label: 'Helm Charts Hardened',
          items: [
            { label: 'About', items: [{ autogenerate: { directory: 'docs/helm-charts/about' } }] },
            { label: 'Advanced', items: [{ autogenerate: { directory: 'docs/helm-charts/advanced' } }] },
          ],
        },
        {
          label: 'Integrate SPIFFE and SPIRE',
          items: [
            { label: 'Microservices', items: [{ autogenerate: { directory: 'docs/microservices' } }] },
            { label: 'Keyless Auth', items: [{ autogenerate: { directory: 'docs/keyless' } }] },
            { label: 'Architecture', items: [{ autogenerate: { directory: 'docs/architecture' } }] },
          ],
        },
        { label: 'Specifications', items: [{ autogenerate: { directory: 'docs/specs' } }] },
      ],
    }),
  ],
});
