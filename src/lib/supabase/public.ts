import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { getSupabasePublicConfig } from './env';

export function createPublicClient() {
  const config = getSupabasePublicConfig();
  if (!config) return null;
  return createSupabaseClient(config.url, config.key, { auth: { persistSession: false, autoRefreshToken: false } });
}
