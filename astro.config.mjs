// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import markdocGrammar from './grammars/markdoc.tmLanguage.json';

const checkLinks = process.env.CHECK_LINKS === 'true';
const site = 'https://starlight.ndjp.net/';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Starlight',
      description: '基于 Astro 的全功能文档网站框架：导航、搜索、国际化、SEO 与代码高亮，开箱即用。',
      logo: {
        light: './src/assets/logo-mark-light.svg',
        dark: './src/assets/logo-mark-dark.svg',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      components: {
        Footer: './src/components/Footer.astro',
      },
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
      },
      lastUpdated: false,
      credits: false,
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' },
      ],
      sidebar: [
        {
          label: '从这里开始',
          items: ['getting-started', 'manual-setup', 'environmental-impact'],
        },
        {
          label: '指南',
          items: [
            { slug: 'guides/pages', label: '页面' },
            { slug: 'guides/project-structure', label: '项目结构' },
            { slug: 'guides/authoring-content', label: '在 Markdown 中创作内容' },
            { slug: 'guides/customization', label: '自定义 Starlight' },
            { slug: 'guides/css-and-tailwind', label: 'CSS 与样式' },
            { slug: 'guides/sidebar', label: '侧边栏导航' },
            { slug: 'guides/site-search', label: '全站搜索' },
            { slug: 'guides/i18n', label: '国际化' },
            { slug: 'guides/overriding-components', label: '重写组件' },
            { slug: 'guides/route-data', label: '路由数据' },
          ],
        },
        {
          label: '组件',
          items: [
            { slug: 'components/using-components', label: '使用组件' },
            { slug: 'components/asides', label: '旁白' },
            { slug: 'components/badges', label: '徽章' },
            { slug: 'components/cards', label: '卡片' },
            { slug: 'components/card-grids', label: '卡片网格' },
            { slug: 'components/link-cards', label: '链接卡片' },
            { slug: 'components/link-buttons', label: '链接按钮' },
            { slug: 'components/tabs', label: '选项卡' },
            { slug: 'components/steps', label: '步骤' },
            { slug: 'components/file-tree', label: '文件树' },
            { slug: 'components/icons', label: '图标' },
            { slug: 'components/code', label: '代码' },
          ],
        },
        {
          label: '参考',
          items: [
            { slug: 'reference/configuration', label: '配置参考' },
            { slug: 'reference/frontmatter', label: 'Frontmatter 参考' },
            { slug: 'reference/overrides', label: '重写参考' },
            { slug: 'reference/plugins', label: '插件参考' },
            { slug: 'reference/icons', label: '图标参考' },
            { slug: 'reference/route-data', label: '路由数据参考' },
          ],
        },
        {
          label: '资源',
          items: [
            { slug: 'resources/plugins', label: '插件和集成' },
            { slug: 'resources/themes', label: '主题' },
            { slug: 'resources/community-content', label: '社区内容' },
            { slug: 'resources/showcase', label: '网站展示' },
          ],
        },
      ],
      expressiveCode: { shiki: { langs: [markdocGrammar] } },
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: new URL('/og.png', site).href },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:alt', content: 'Starlight —— 用 Astro 构建出色的文档网站' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#f2efe8' },
        },
      ],
      customCss: [
        '@fontsource/instrument-serif/400.css',
        '@fontsource/instrument-serif/400-italic.css',
        '@fontsource-variable/jetbrains-mono/index.css',
        './src/styles/docs.css',
      ],
      plugins: checkLinks
        ? [
            starlightLinksValidator({
              exclude: ['/'],
              errorOnFallbackPages: false,
              errorOnInconsistentLocale: true,
              errorOnLocalLinks: true,
            }),
          ]
        : [],
    }),
  ],
});
