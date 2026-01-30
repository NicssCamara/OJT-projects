import { createClient } from "@supabase/supabase-js";

export const supabase= createClient(
    "https://xvkzoydotjkezhlxnesr.supabase.co", 
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2a3pveWRvdGprZXpobHhuZXNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3MzA3MDQsImV4cCI6MjA4NTMwNjcwNH0.gYnTSfOR6rkuC2vrJPBU1-9vaJvc_9hOsK4drvUR3VQ")