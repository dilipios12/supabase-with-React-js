import { createClient } from "@supabase/supabase-js";



export const supabase=createClient(
    "https://bnprfmttzjtpfnkjfubj.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJucHJmbXR0emp0cGZua2pmdWJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMwOTkxOTcsImV4cCI6MjA3ODY3NTE5N30.vaGbbFbmQ7V53Qcoyce2acF8qHBoaqhyFRKj_nL0SIg"
)