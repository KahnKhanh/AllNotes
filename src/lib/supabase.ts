import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

/**
 * Indicates whether valid Supabase credentials are present in Vite env vars.
 */
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabasePublishableKey &&
    supabasePublishableKey !== 'your_supabase_publishable_key'
);

if (!isSupabaseConfigured) {
  console.warn(
    'Missing Supabase environment variables. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in your environment (e.g. .env.local for local dev or Cloudflare Production environment variables before running vite build).'
  );
}

/**
 * Reusable Supabase client configured with Vite public environment variables.
 * Returns null if the required environment variables are not set.
 */
export const supabase =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey)
    : null;
