export const categories = ['development', 'reading', 'thinking', 'life'] as const;
export type Category = typeof categories[number];

export const categoryText = {
  development: {
    'zh-CN': ['开发笔记', '写代码时的取舍、实现和踩坑。'],
    en: ['Development', 'Trade-offs, implementations, and lessons from building software.'],
  },
  reading: {
    'zh-CN': ['阅读笔记', '书、文章，以及读完之后还想追问的问题。'],
    en: ['Reading', 'Books, articles, and questions worth following after the last page.'],
  },
  thinking: {
    'zh-CN': ['思考笔记', '暂时没有定论，但值得写下来想明白的问题。'],
    en: ['Ideas', 'Questions that deserve a closer look before they deserve an answer.'],
  },
  life: {
    'zh-CN': ['生活笔记', '日常观察和亲手试过的小事。'],
    en: ['Life', 'Everyday observations and small experiments.'],
  },
} as const;
