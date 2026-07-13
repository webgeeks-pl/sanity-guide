import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Przewodnik Sanity',
  tagline: 'Instrukcja obsługi CMS',
  url: 'https://webgeeks-pl.github.io',
  organizationName: "webgeeks-pl",
  baseUrl: '/sanity-guide',
  projectName: 'sanity-guide',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  i18n: {
    defaultLocale: 'pl',
    locales: ['pl'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/', // docs become the homepage, no /docs prefix
          sidebarPath: './sidebars.ts',
        },
        blog: false, // turn off blog entirely
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
};

export default config;