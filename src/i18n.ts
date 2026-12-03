export type Locale = 'zh-CN' | 'en';

export const text = {
  'zh-CN': {
    siteTitle: '笔记博客', description: 'ledshic 的开发、阅读、思考和生活笔记。',
    nav: '主导航', notes: '笔记', about: '关于', skip: '跳到正文', top: '回到顶部',
    languages: '网站语言', read: '阅读全文', back: '返回笔记',
    eyebrow: '个人网站 / FIELD NOTES', punctuation: '。',
    intro: '我是 ledshic，做前端，也在把关注点往服务端延伸。这里记录做过的取舍、想验证的点子，以及值得留下来的实现细节。',
    browse: '翻阅笔记', notebook: '技术笔记', notebookIntro: '从一个具体问题开始。',
    aboutTitle: '关于这个站', aboutCopy: '主要关注 JavaScript、TypeScript 和 Web 工程，也在摸索 Node.js、BFF 和个人 Agent 的做法。这个站从几篇短笔记起步，源码在 GitHub。',
    source: '查看本站源码',
    jottings: '随记', jottingsIntro: '没想完的问题、临时的联想，还有后来改了主意的事。',
    articles: '文章', articlesIntro: '整理成篇、发布后主要留存的笔记，按主题归档。',
    living: '常青文档', livingIntro: '放在同一个地址、持续修订的文档，比如措辞笔记、清单和手册。',
    livingEmpty: '还没有常青文档。', updated: '更新于',
    jottingsEmpty: '还没有随记。', jottingLink: '随记链接',
  },
  en: {
    siteTitle: 'Notebook', description: 'Notes by ledshic on development, reading, ideas, and everyday life.',
    nav: 'Main navigation', notes: 'Notes', about: 'About', skip: 'Skip to content', top: 'Back to top',
    languages: 'Site language', read: 'Read the full note', back: 'Back to notes',
    eyebrow: 'PERSONAL SITE / FIELD NOTES', punctuation: '.',
    intro: 'I’m ledshic, a frontend developer exploring the server side. This is where I write down trade-offs I’ve made, ideas worth testing, and implementation details I want to remember.',
    browse: 'Browse notes', notebook: 'Technical notes', notebookIntro: 'Start with a concrete problem.',
    aboutTitle: 'About this site', aboutCopy: 'I work mainly with JavaScript, TypeScript, and the web. I’m also exploring Node.js, backend-for-frontend design, and personal agents. This site started with a few short notes. The source is on GitHub.',
    source: 'View the source',
    jottings: 'Jottings', jottingsIntro: 'Open questions, passing connections, and things I’ve changed my mind about.',
    articles: 'Articles', articlesIntro: 'Finished pieces, archived by topic.',
    living: 'Living Documents', livingIntro: 'Notes that grow in place, from wording guides to checklists and handbooks.',
    livingEmpty: 'No living documents yet.', updated: 'Updated',
    jottingsEmpty: 'No jottings yet.', jottingLink: 'Link to this jotting',
  },
} as const;

export function localPath(locale: Locale, path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (locale === 'en' ? '/en' : '') + path;
}
