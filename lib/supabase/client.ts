'use client'

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Profile = {
  id: string
  email: string
  display_name: string
  last_online: string
  is_admin: boolean
}

export type Message = {
  id: string
  user_id: string
  sender: 'user' | 'admin'
  content: string | null
  file_path: string | null
  file_type: string | null
  seen: boolean
  created_at: string
}

export type Setting = {
  id: string
  setting_key: string
  setting_value: string | null
  updated_at: string
}
