'use client';

import type { ElementType, HTMLAttributes } from 'react';
import { dict, type Key } from '@/lib/i18n';
import { useLang } from './LangProvider';

type Props = HTMLAttributes<HTMLElement> & {
  k: Key;
  as?: ElementType;
  href?: string;
  target?: string;
  rel?: string;
  dir?: string;
  scope?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  colSpan?: number;
};

/** Renders a translated string. Values may contain inline markup (e.g. <em>) from lib/i18n.ts. */
export default function T({ k, as: Tag = 'span', ...rest }: Props) {
  const { lang } = useLang();
  const html = (dict[lang] as Record<string, string>)[k] ?? dict.en[k];
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}
