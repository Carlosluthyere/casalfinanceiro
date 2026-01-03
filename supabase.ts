
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://yvcocxwgltzuypmfpnjz.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_dME-CYRr_4vvKCfNRTOl9g_LR8OyObN';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
