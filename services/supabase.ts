import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xdxzvlrjilhazlswxkdc.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhkeHp2bHJqaWxoYXpsc3d4a2RjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2NDQ4NjksImV4cCI6MjA4OTIyMDg2OX0.7NZwbLLwu2KgJrRp2y4An7hBLRXc9RU6Btb3wwkualI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
