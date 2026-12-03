export const categories = ['All Tools', 'AI Tools', 'PDF Tools', 'Image Tools', 'Text Tools', 'Calculators']

export const aiTools = [
  { name: 'ChatGPT', category: 'AI Assistant', description: 'An AI assistant for writing, brainstorming, learning and problem solving.', pricing: 'Free plan available', url: 'https://chatgpt.com', tag: 'Popular' },
  { name: 'Google Gemini', category: 'AI Assistant', description: 'Google AI assistant for research, writing, reasoning and creative tasks.', pricing: 'Free plan available', url: 'https://gemini.google.com', tag: 'Popular' },
  { name: 'Claude', category: 'AI Assistant', description: 'AI assistant designed for writing, analysis, coding and long-form work.', pricing: 'Free plan available', url: 'https://claude.ai', tag: 'Writing' },
  { name: 'Perplexity', category: 'AI Research', description: 'AI-powered answer engine for exploring topics and finding sources.', pricing: 'Free plan available', url: 'https://www.perplexity.ai', tag: 'Research' },
  { name: 'Canva Magic Studio', category: 'AI Design', description: 'AI-assisted design and content creation tools inside Canva.', pricing: 'Free plan with limits', url: 'https://www.canva.com/magic-studio/', tag: 'Design' },
  { name: 'Adobe Firefly', category: 'AI Image', description: 'Generative AI tools for creating and editing visual content.', pricing: 'Free credits available', url: 'https://firefly.adobe.com', tag: 'Image' },
  { name: 'Runway', category: 'AI Video', description: 'AI-powered video generation and creative editing tools.', pricing: 'Free credits or plan may vary', url: 'https://runwayml.com', tag: 'Video' },
  { name: 'ElevenLabs', category: 'AI Audio', description: 'AI voice generation, text-to-speech and audio tools.', pricing: 'Free plan available', url: 'https://elevenlabs.io', tag: 'Audio' },
  { name: 'GitHub Copilot', category: 'AI Coding', description: 'AI coding assistant integrated into supported development environments.', pricing: 'Plan options available', url: 'https://github.com/features/copilot', tag: 'Coding' },
  { name: 'DeepL Write', category: 'AI Writing', description: 'Writing assistance for improving clarity, tone and phrasing.', pricing: 'Free features available', url: 'https://www.deepl.com/write', tag: 'Writing' },
  { name: 'Notion AI', category: 'AI Productivity', description: 'AI features for summarizing, drafting and organizing work in Notion.', pricing: 'Plan options available', url: 'https://www.notion.com/product/ai', tag: 'Productivity' },
  { name: 'Poe', category: 'AI Assistant', description: 'Explore and interact with a range of AI bots in one place.', pricing: 'Free access with limits', url: 'https://poe.com', tag: 'Explore' }
]

export const articles = [
  { title: 'How to choose the right AI tool for your work', category: 'AI Guides', date: 'Starter guide', excerpt: 'Compare the task you need to complete, output quality, privacy, limits and pricing before choosing an AI tool.' },
  { title: 'How to compress images without losing too much quality', category: 'How-to', date: 'Practical guide', excerpt: 'Learn how image dimensions, format and compression quality affect file size and visual clarity.' },
  { title: 'PDF file size explained: simple ways to reduce it', category: 'How-to', date: 'Practical guide', excerpt: 'Understand why PDFs become large and what you can do before sharing or storing them.' }
]