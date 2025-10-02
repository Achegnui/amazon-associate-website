import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Banner {
  id: string;
  title: string;
  image_url: string;
  affiliate_link: string;
  position: number;
  is_active: boolean;
  created_at: string;
}

export interface Widget {
  id: string;
  title: string;
  widget_code: string;
  widget_type: string;
  position: number;
  is_active: boolean;
  created_at: string;
}

export interface SpecialLink {
  id: string;
  title: string;
  product_name: string;
  product_image: string;
  affiliate_link: string;
  category: string;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
}
