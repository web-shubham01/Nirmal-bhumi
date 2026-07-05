/**
 * auth-helper.js
 * Shared authentication helpers for Nirmal Bhumi Properties.
 * Exposes a global `authHelper` object.
 */

(function () {
    // Helper to get the currently logged-in user
    async function getCurrentUser() {
        if (!window.supabaseClient) {
            console.error("Supabase client not initialized.");
            return null;
        }
        try {
            const { data: { session }, error } = await window.supabaseClient.auth.getSession();
            if (error || !session) return null;
            return session.user;
        } catch (err) {
            console.error("Error in getCurrentUser:", err);
            return null;
        }
    }

    // Helper to query the profiles table for the current user's role ('buyer' or 'admin')
    async function getUserRole(userId) {
        if (!window.supabaseClient) {
            console.error("Supabase client not initialized.");
            return null;
        }
        try {
            let id = userId;
            if (!id) {
                const user = await getCurrentUser();
                if (!user) return null;
                id = user.id;
            }
            const { data, error } = await window.supabaseClient
                .from('profiles')
                .select('role')
                .eq('id', id)
                .single();
            
            if (error) {
                console.error("Error querying user role:", error.message);
                return null;
            }
            return data ? data.role : null;
        } catch (err) {
            console.error("Error in getUserRole:", err);
            return null;
        }
    }

    // Helper to sign out and redirect to the homepage
    async function logout() {
        if (!window.supabaseClient) return;
        try {
            await window.supabaseClient.auth.signOut();
        } catch (err) {
            console.error("Error signing out:", err);
        } finally {
            window.location.href = 'index.html';
        }
    }

    // Expose helpers globally
    window.authHelper = {
        getCurrentUser,
        getUserRole,
        logout
    };
})();
