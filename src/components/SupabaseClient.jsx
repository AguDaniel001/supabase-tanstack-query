import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ujrpwkvuszhczvuzswbe.supabase.co";

const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVqcnB3a3Z1c3poY3p2dXpzd2JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQzMTg0NjYsImV4cCI6MjA2OTg5NDQ2Nn0.nvBG_fobsLlxNP8ogOqptOpd9F8ZEK6yHo4GV0qAVDc";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
