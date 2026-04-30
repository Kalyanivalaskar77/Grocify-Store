import { createClient } from '@supabase/supabase-js'

// या दोन गोष्टी तुला Supabase च्या Settings > API मध्ये मिळतील
const supabaseUrl = 'https://zdlyhcqxtznxovlubego.supabase.co'
const supabaseKey = 'sb_publishable__MjNfN6hFHS80IQzMwbedA_CEiy_A5y'

export const supabase = createClient(supabaseUrl, supabaseKey) 