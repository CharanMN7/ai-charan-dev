import { Separator } from '@/components/ui/separator';
import { ExternalLinkIcon } from 'lucide-react';

interface Resource {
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

const resources: Resource[] = [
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

export default function ResourcesPage() {
  return (
    <>
      <div className="font-light text-muted-foreground text-lg">
        <h2 className="text-4xl font-bold text-primary">Resources</h2>
        <p>Here are some useful resources I&apos;ve found while learning AI.</p>
        <p>I&apos;ll keep updating these as I discover more.</p>
      </div>

      {resources.map((resource: Resource, index: number) => (
        <section key={index} className="font-light space-y-4 text-lg">
          <h3 className="text-2xl font-bold">{resource.sectionTitle}</h3>

          <Separator className="-mt-2" />

          {resource.sectionContent.map((sectionContent, index) => (
            <section key={index} className="font-light space-y-2">
              <h4 className="text-xl font-bold">{sectionContent.title}</h4>

              {sectionContent.listType === 'ol' ? (
                <ol className="list-decimal list-outside pl-6 space-y-2 my-1">
                  {sectionContent.listItems.map((listItem, index) => (
                    <li key={index}>
                      <a
                        href={listItem.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-blue-500 underline-offset-5"
                      >
                        {listItem.title}{' '}
                        <sup>
                          <ExternalLinkIcon className="size-3 inline" />
                        </sup>
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className="list-disc list-outside pl-6 space-y-2 my-1">
                  {sectionContent.listItems.map((listItem, index) => (
                    <li key={index}>
                      <a
                        href={listItem.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-blue-500 underline-offset-5"
                      >
                        {listItem.title}{' '}
                        <sup>
                          <ExternalLinkIcon className="size-3 inline" />
                        </sup>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </section>
      ))}
    </>
  );
}
