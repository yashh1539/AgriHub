/* ═══════════════════════════════════════════════
   AgriHub — Dashboard Module
   Uses shared supabaseClient from supabase-client.js
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    checkDashboardAuth();
    loadDashboardData();
});

async function checkDashboardAuth() {
    const userName = localStorage.getItem('agrihub_user_name');
    if (!userName) {
        // Try Supabase session check via shared client
        try {
            if (supabaseClient) {
                const { data: { session } } = await supabaseClient.auth.getSession();
                if (!session) {
                    window.location.href = 'index.html';
                    return;
                }
            }
        } catch (e) {
            // If Supabase not available, allow demo access
        }
    }
}

function loadDashboardData() {
    const userName = localStorage.getItem('agrihub_user_name') || 'Farmer';

    const dashUserName = document.getElementById('dashUserName');
    const dashUserMobile = document.getElementById('dashUserMobile');

    if (dashUserName) dashUserName.textContent = userName;
    if (dashUserMobile) dashUserMobile.textContent = '📱 Demo User';

    // Load stats from localStorage
    const calcs = parseInt(localStorage.getItem('agrihub_calc_count') || '0');
    const crops = parseInt(localStorage.getItem('agrihub_crop_count') || '0');
    const saved = parseInt(localStorage.getItem('agrihub_saved_count') || '0');

    const statValues = document.querySelectorAll('.dash-stat-value');
    if (statValues[0]) statValues[0].textContent = calcs;
    if (statValues[1]) statValues[1].textContent = crops;
    if (statValues[2]) statValues[2].textContent = saved;

    // Dashboard sidebar nav
    document.querySelectorAll('.dash-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            document.querySelectorAll('.dash-nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Logout — use shared client
    document.getElementById('dashLogout')?.addEventListener('click', async () => {
        try {
            if (supabaseClient) {
                await supabaseClient.auth.signOut();
            }
        } catch (e) { /* ignore */ }
        localStorage.removeItem('agrihub_user_name');
        window.location.href = 'index.html';
    });
}
