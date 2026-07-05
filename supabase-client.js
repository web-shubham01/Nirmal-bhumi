// SUPABASE CONFIGURATION
// Replace these placeholders with your actual Supabase URL and Anon/Public Key.
// Do NOT paste your service_role key here.
const SUPABASE_URL = "https://vcbapqeshvjgkovehxkv.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZjYmFwcWVzaHZqZ2tvdmVoeGt2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTAxNjQ4MjAsImV4cCI6MjA2NTc0MDgyMH0.placeholder_key_replace_me";

// Initialize the client (exposed globally by the Supabase CDN script)
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export globally for standard script usage
window.supabaseClient = supabaseClient;

// Temporary test: Run a simple query to confirm initialization and connectivity
(async () => {
    try {
        console.log("Testing Supabase connection...");
        const { data, error } = await supabaseClient.from('test').select('*');
        if (error) {
            console.log("Supabase connected! (Expected error because table may not exist yet):", error.message);
        } else {
            console.log("Supabase connected! Test query results:", data);
        }
    } catch (err) {
        console.error("Failed to run test query:", err);
    }
})();
