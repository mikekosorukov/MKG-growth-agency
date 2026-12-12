import type { ComponentType } from 'react';
import JtbdUnifiedView from '@/components/blog/posts/jtbd-unified-view';

const bodies: Record<string, ComponentType> = {
  'jobs-to-be-done-a-unified-view-of-the-frameworks': JtbdUnifiedView,
};

export function getPostBody(slug: string): ComponentType | undefined {
  return bodies[slug];
}
