import { createClient } from '@supabase/supabase-js'

// Replace with your actual Supabase URL and anon key
const supabaseUrl = 'https://YOUR_PROJECT_ID.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFxY3RodW56YnVrYWVmem9hbHVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NjQwMjAsImV4cCI6MjA3MDM0MDAyMH0.a7Zfr4J8rzDpGdQw7xINra_JjZl_Le3K7nD_vEb6iyc'

export const supabase = createClient(supabaseUrl, supabaseKey)
