import { z } from 'zod';

export const skillFrontmatterSchema = z.object({
  name: z.string().regex(/^[a-z0-9-]+$/),
  version: z.string(),
  description: z.string(),
  author: z.string(),
  license: z.string(),
  claude_min_version: z.string(),
  triggers: z.array(z.string()),
  allowed_tools: z.array(z.string()),
  dependencies: z.array(z.string()).optional().default([]),
  tags: z.array(z.string()).optional().default([])
});

export type SkillFrontmatter = z.infer<typeof skillFrontmatterSchema>;
