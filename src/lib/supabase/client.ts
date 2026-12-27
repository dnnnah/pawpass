'use client';

import { createBrowserClient } from '@supabase/ssr';
import { getSupabasePublicConfig } from './env';

export function createClient() {
  const config = getSupabasePublicConfig();
  if (!config) throw new Error('Falta configurar Supabase.');
  return createBrowserClient(config.url, config.key);
}
