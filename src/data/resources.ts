export interface Resource {
  sectionTitle: string;
  sectionContent: {
    title: string;
    listType: 'ol' | 'ul';
    listItems: {
      title: string;
      href: string;
    }[];
  }[];
}

export const resources: Resource[] = [
  {
    sectionTitle: 'AI Fundamentals',
    sectionContent: [
      {
        title: 'Getting Started',
        listType: 'ol',
        listItems: [
          {
            title: 'Introduction to Artificial Intelligence (Coursera)',
            href: 'https://www.coursera.org/learn/ai-for-everyone',
          },
          {
            title: 'Elements of AI — Free Online Course',
            href: 'https://www.elementsofai.com/',
          },
        ],
      },
      {
        title: 'Deep Learning',
        listType: 'ol',
        listItems: [
          {
            title: 'Deep Learning Specialization (Andrew Ng)',
            href: 'https://www.coursera.org/specializations/deep-learning',
          },
          {
            title: 'Fast.ai — Practical Deep Learning for Coders',
            href: 'https://course.fast.ai/',
          },
        ],
      },
    ],
  },
  {
    sectionTitle: 'LLMs & Agents',
    sectionContent: [
      {
        title: 'Courses & Guides',
        listType: 'ol',
        listItems: [
          {
            title: 'LangChain Documentation',
            href: 'https://python.langchain.com/docs/introduction/',
          },
          {
            title: 'Anthropic Prompt Engineering Guide',
            href: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
          },
          {
            title: 'OpenAI Cookbook',
            href: 'https://cookbook.openai.com/',
          },
        ],
      },
      {
        title: 'Frameworks & Tools',
        listType: 'ul',
        listItems: [
          {
            title: 'Vercel AI SDK',
            href: 'https://sdk.vercel.ai/docs',
          },
          {
            title: 'Hugging Face Transformers',
            href: 'https://huggingface.co/docs/transformers/index',
          },
          {
            title: 'Ollama — Run LLMs Locally',
            href: 'https://ollama.com/',
          },
        ],
      },
      {
        title: 'Communities',
        listType: 'ul',
        listItems: [
          {
            title: 'r/LocalLLaMA',
            href: 'https://www.reddit.com/r/LocalLLaMA/',
          },
          {
            title: 'Latent Space Discord',
            href: 'https://www.latent.space/',
          },
        ],
      },
    ],
  },
];
