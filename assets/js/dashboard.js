/* ═══════════════════════════════════════════════
   AgriHub — Dashboard Module
   Full Supabase integration: stats, history, schemes, profile
   Uses shared supabaseClient from supabase-client.js
   ═══════════════════════════════════════════════ */

/* ── Date formatter ── */
function formatDate(isoString) {
    if (!isoString) return 'Date not available';
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return 'Invalid date';
    return d.toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
}

/* ── Tab Switching ── */
function initTabs() {
    document.querySelectorAll('.dash-nav-link').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;

            // Update active nav
            document.querySelectorAll('.dash-nav-link').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show correct section
            document.querySelectorAll('.dash-section').forEach(s => s.classList.remove('active'));
            const target = document.getElementById('section-' + section);
            if (target) target.classList.add('active');
        });
    });
}

/* ── Load Stats ── */
async function loadStats(userId) {
    try {
        const [calcRes, cropRes, schemeRes] = await Promise.all([
            supabaseClient.from('fertilizer_calculations').select('*', { count: 'exact', head: true }).eq('user_id', userId),
            supabaseClient.from('crop_advisor_history').select('*', { count: 'exact', head: true }).eq('user_id', userId),
            supabaseClient.from('saved_schemes').select('*', { count: 'exact', head: true }).eq('user_id', userId)
        ]);

        const calcCount   = calcRes.count ?? 0;
        const cropCount   = cropRes.count ?? 0;
        const schemeCount = schemeRes.count ?? 0;

        animateCounter('stat-calculations', calcCount);
        animateCounter('stat-crops', cropCount);
        animateCounter('stat-schemes', schemeCount);
    } catch (e) {
        console.warn('[AgriHub] Could not load stats:', e.message);
    }
}

/* ── Animate counter from 0 to target ── */
function animateCounter(elId, target) {
    const el = document.getElementById(elId);
    if (!el) return;
    const duration = 600;
    const start = performance.now();
    function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        el.textContent = Math.round(progress * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
    }
    requestAnimationFrame(step);
}

/* ── Load Calculations ── */
async function loadCalculations(userId) {
    const container = document.getElementById('calculations-list');
    if (!container) return;

    try {
        const { data, error } = await supabaseClient
            .from('fertilizer_calculations')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(10);

        if (error) throw error;

        if (!data || data.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="empty-state-icon">🧪</span>
                    <h4>No calculations yet</h4>
                    <p>Use the Fertilizer Calculator to create your first recommendation.</p>
                    <a href="fertilizer.html" class="btn-empty-action">Make your first calculation →</a>
                </div>`;
            return;
        }

        container.innerHTML = `<div class="history-list">${data.map((rec, idx) => `
            <div class="history-card" style="animation-delay:${idx * 0.05}s">
                <div class="history-card-body">
                    <div class="history-card-title">🌱 ${escapeHtml(rec.crop_name)}</div>
                    <div class="history-card-date">🗓️ ${formatDate(rec.created_at)}</div>
                    <div class="history-card-details">
                        <span class="detail-chip">📐 ${rec.land_size} ${rec.land_unit || 'acres'}</span>
                        ${rec.nitrogen   != null ? `<span class="detail-chip">N: ${rec.nitrogen} kg (Urea)</span>`      : ''}
                        ${rec.phosphorus != null ? `<span class="detail-chip">P: ${rec.phosphorus} kg (DAP)</span>`     : ''}
                        ${rec.potassium  != null ? `<span class="detail-chip">K: ${rec.potassium} kg (MOP)</span>`      : ''}
                        ${rec.notes ? `<span class="detail-chip" style="max-width:100%; font-size:0.74rem; color:#6b7280;">📝 ${escapeHtml(rec.notes)}</span>` : ''}
                    </div>
                </div>
                <button class="btn-delete" data-id="${rec.id}" data-type="calculation" title="Delete this record">🗑️ Delete</button>
            </div>`).join('')}
        </div>`;

        // Attach delete listeners
        container.querySelectorAll('.btn-delete[data-type="calculation"]').forEach(btn => {
            btn.addEventListener('click', () => deleteRecord('fertilizer_calculations', btn.dataset.id, loadCalculationsWrapper.bind(null, userId), 'stat-calculations'));
        });

    } catch (e) {
        console.warn('[AgriHub] loadCalculations error:', e.message);
        container.innerHTML = errorState('Could not load calculations. Please check your connection.');
    }
}

async function loadCalculationsWrapper(userId) {
    await loadCalculations(userId);
    await loadStats(userId);
}

/* ── Load Crop History ── */
async function loadCropHistory(userId) {
    const container = document.getElementById('crops-list');
    if (!container) return;

    try {
        const { data, error } = await supabaseClient
            .from('crop_advisor_history')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(10);

        if (error) throw error;

        if (!data || data.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="empty-state-icon">🌱</span>
                    <h4>No crop history yet</h4>
                    <p>Use the Crop Advisor to get AI-powered recommendations.</p>
                    <a href="crop-advisor.html" class="btn-empty-action">Get crop advice →</a>
                </div>`;
            return;
        }

        const seasonLabel   = { kharif: '☔ Kharif', rabi: '❄️ Rabi', zaid: '☀️ Zaid' };
        const soilLabel     = { black: 'Black', red: 'Red', alluvial: 'Alluvial', sandy: 'Sandy' };
        const investLabel   = { low: '💰 Low', medium: '💰💰 Medium', high: '💰💰💰 High' };

        container.innerHTML = `<div class="history-list">${data.map((rec, idx) => `
            <div class="history-card" style="animation-delay:${idx * 0.05}s">
                <div class="history-card-body">
                    <div class="history-card-title">🌾 ${escapeHtml(rec.recommended_crop || 'Unknown crop')}</div>
                    <div class="history-card-date">🗓️ ${formatDate(rec.created_at)}</div>
                    <div class="history-card-details">
                        ${rec.season    ? `<span class="detail-chip season">${seasonLabel[rec.season] || rec.season}</span>` : ''}
                        ${rec.soil_type ? `<span class="detail-chip soil">🪨 ${soilLabel[rec.soil_type] || rec.soil_type} soil</span>` : ''}
                        ${rec.investment ? `<span class="detail-chip">${investLabel[rec.investment] || rec.investment} investment</span>` : ''}
                        ${rec.expected_profit ? `<span class="detail-chip profit">📈 ${escapeHtml(rec.expected_profit)}</span>` : ''}
                    </div>
                </div>
                <button class="btn-delete" data-id="${rec.id}" data-type="crop" title="Delete this record">🗑️ Delete</button>
            </div>`).join('')}
        </div>`;

        container.querySelectorAll('.btn-delete[data-type="crop"]').forEach(btn => {
            btn.addEventListener('click', () => deleteRecord('crop_advisor_history', btn.dataset.id, loadCropHistoryWrapper.bind(null, userId), 'stat-crops'));
        });

    } catch (e) {
        console.warn('[AgriHub] loadCropHistory error:', e.message);
        container.innerHTML = errorState('Could not load crop history. Please check your connection.');
    }
}

async function loadCropHistoryWrapper(userId) {
    await loadCropHistory(userId);
    await loadStats(userId);
}

/* ── Load Saved Schemes ── */
async function loadSavedSchemes(userId) {
    const container = document.getElementById('saved-list');
    if (!container) return;

    try {
        const { data, error } = await supabaseClient
            .from('saved_schemes')
            .select('*')
            .eq('user_id', userId)
            .order('saved_at', { ascending: false });

        if (error) throw error;

        if (!data || data.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="empty-state-icon">🏛️</span>
                    <h4>No saved schemes yet</h4>
                    <p>Browse government schemes and click "🔖 Save" to bookmark them here.</p>
                    <a href="schemes.html" class="btn-empty-action">Browse schemes →</a>
                </div>`;
            return;
        }

        container.innerHTML = `<div class="history-list">${data.map((rec, idx) => `
            <div class="saved-scheme-card" style="animation-delay:${idx * 0.05}s">
                <div>
                    <div class="saved-scheme-title">🏛️ ${escapeHtml(rec.scheme_name)}</div>
                    <div class="saved-scheme-date">🗓️ Saved ${formatDate(rec.saved_at)}</div>
                    ${rec.scheme_description ? `<p class="saved-scheme-desc">${escapeHtml(rec.scheme_description)}</p>` : ''}
                    <div class="saved-scheme-actions">
                        ${rec.apply_url ? `<a href="${rec.apply_url}" target="_blank" rel="noopener noreferrer" class="btn-apply-link">Apply Now →</a>` : ''}
                    </div>
                </div>
                <button class="btn-delete" data-id="${rec.id}" data-type="scheme" title="Remove this scheme">❌ Remove</button>
            </div>`).join('')}
        </div>`;

        container.querySelectorAll('.btn-delete[data-type="scheme"]').forEach(btn => {
            btn.addEventListener('click', () => deleteRecord('saved_schemes', btn.dataset.id, loadSavedSchemesWrapper.bind(null, userId), 'stat-schemes'));
        });

    } catch (e) {
        console.warn('[AgriHub] loadSavedSchemes error:', e.message);
        container.innerHTML = errorState('Could not load saved schemes. Please check your connection.');
    }
}

async function loadSavedSchemesWrapper(userId) {
    await loadSavedSchemes(userId);
    await loadStats(userId);
}

/* ── Delete a Record ── */
async function deleteRecord(table, id, refreshFn, statEl) {
    try {
        const { error } = await supabaseClient.from(table).delete().eq('id', id);
        if (error) throw error;
        showToast('Record removed successfully.', 'success');
        await refreshFn();
    } catch (e) {
        console.warn('[AgriHub] Delete error:', e.message);
        showToast('Could not delete record. Please try again.', 'error');
    }
}

/* ── Load Profile ── */
async function loadProfile(user) {
    const container = document.getElementById('profile-card');
    if (!container) return;

    try {
        // Try to get profile from user_profiles table
        let profileName   = user.user_metadata?.full_name || localStorage.getItem('agrihub_user_name') || '—';
        let profileMobile = user.user_metadata?.mobile_number || '—';

        try {
            const { data: profile } = await supabaseClient
                .from('user_profiles')
                .select('full_name, mobile_number')
                .eq('user_id', user.id)
                .single();
            if (profile?.full_name)     profileName   = profile.full_name;
            if (profile?.mobile_number) profileMobile = profile.mobile_number;
        } catch (_) { /* use metadata fallback */ }

        // Mask mobile: show only last 4 digits
        const maskedMobile = profileMobile !== '—'
            ? '•••• •••• ' + String(profileMobile).slice(-4)
            : '—';

        // Get total activity
        const [calcRes, cropRes, schemeRes] = await Promise.all([
            supabaseClient.from('fertilizer_calculations').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
            supabaseClient.from('crop_advisor_history').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
            supabaseClient.from('saved_schemes').select('*', { count: 'exact', head: true }).eq('user_id', user.id)
        ]);

        const totalActivity = (calcRes.count ?? 0) + (cropRes.count ?? 0) + (schemeRes.count ?? 0);

        container.innerHTML = `
            <div class="profile-field">
                <span class="profile-label">Full Name</span>
                <span class="profile-value">👤 ${escapeHtml(profileName)}</span>
            </div>
            <div class="profile-field">
                <span class="profile-label">Mobile</span>
                <span class="profile-value">📱 ${maskedMobile}</span>
            </div>
            <div class="profile-field">
                <span class="profile-label">Member Since</span>
                <span class="profile-value">📅 ${formatDate(user.created_at)}</span>
            </div>
            <div class="profile-field">
                <span class="profile-label">Total Activity</span>
                <span class="profile-value">⚡ ${totalActivity} action${totalActivity !== 1 ? 's' : ''}</span>
            </div>
            <div class="profile-field">
                <span class="profile-label">Account Status</span>
                <span class="profile-value" style="color:#10B981; font-weight:600;">✅ Active</span>
            </div>`;

    } catch (e) {
        console.warn('[AgriHub] loadProfile error:', e.message);
        container.innerHTML = errorState('Could not load profile. Please check your connection.');
    }
}

/* ── Helper: escape HTML ── */
function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

/* ── Helper: error state HTML ── */
function errorState(message) {
    return `<div class="error-state">⚠️ ${message}</div>`;
}

/* ── Show "last updated" indicator ── */
function showLastUpdated() {
    const el = document.getElementById('lastUpdated');
    if (el) el.style.display = 'flex';
    const text = document.getElementById('lastUpdatedText');
    if (text) text.textContent = 'Last updated: just now';
}

/* ── Main Init ── */
document.addEventListener('DOMContentLoaded', async () => {
    // Check auth
    if (!supabaseClient) {
        console.warn('[AgriHub] Supabase not available.');
        return;
    }

    let user = null;
    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session?.user) {
            // No session — redirect to home
            window.location.href = 'index.html';
            return;
        }
        user = session.user;
    } catch (e) {
        console.warn('[AgriHub] Auth check failed:', e.message);
        // Fallback: check localStorage
        const localName = localStorage.getItem('agrihub_user_name');
        if (!localName) {
            window.location.href = 'index.html';
            return;
        }
    }

    // Set user display name
    const displayName = user?.user_metadata?.full_name
        || localStorage.getItem('agrihub_user_name')
        || 'Farmer';

    const dashUserName = document.getElementById('dashUserName');
    if (dashUserName) dashUserName.textContent = displayName;

    const dashUserMobile = document.getElementById('dashUserMobile');
    if (dashUserMobile && user?.user_metadata?.mobile_number) {
        const mob = String(user.user_metadata.mobile_number);
        dashUserMobile.textContent = '📱 ••••' + mob.slice(-4);
    } else if (dashUserMobile) {
        dashUserMobile.textContent = '📱 AgriHub Member';
    }

    // Greeting in navbar
    const greetEl = document.getElementById('userGreeting');
    if (greetEl) greetEl.textContent = `👋 Hello, ${displayName.split(' ')[0]}`;

    // Init tab switching
    initTabs();

    // Load all data if user is available
    if (user) {
        try {
            // Load stats immediately
            await loadStats(user.id);

            // Load section data asynchronously
            loadCalculations(user.id);
            loadCropHistory(user.id);
            loadSavedSchemes(user.id);
            loadProfile(user);

            showLastUpdated();
        } catch (e) {
            console.warn('[AgriHub] Dashboard data load error:', e.message);
            showToast('Could not load data. Please check your connection.', 'error');
        }
    }

    // Logout button
    document.getElementById('dashLogout')?.addEventListener('click', async () => {
        try {
            if (supabaseClient) await supabaseClient.auth.signOut();
        } catch (e) { /* ignore */ }
        localStorage.removeItem('agrihub_user_name');
        showToast('Logged out successfully.', 'info');
        setTimeout(() => { window.location.href = 'index.html'; }, 800);
    });
});
