/* ═══════════════════════════════════════════════
   AgriHub — Supabase Authentication
   Uses shared supabaseClient from supabase-client.js
   ═══════════════════════════════════════════════ */

// `supabaseClient` is initialised in supabase-client.js (loaded before this file)

document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    initAuthForms();
});

/* ── Initialize Auth ── */
async function initAuth() {
    if (!supabaseClient) return;
    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session?.user) {
            updateAuthUI(session.user);
            const name = localStorage.getItem('agrihub_user_name');
            if (name) {
                const greetEl = document.getElementById('userGreeting');
                if (greetEl) greetEl.textContent = `👋 Hello, ${name.split(' ')[0]}`;
            }
        }
        supabaseClient.auth.onAuthStateChange((event, session) => {
            updateAuthUI(session?.user || null);
        });
    } catch (e) {
        console.warn('Auth init error:', e.message);
    }
}

/* ── Update Auth UI ── */
function updateAuthUI(user) {
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    if (user) {
        authButtons?.classList.add('hidden');
        userMenu?.classList.remove('hidden');
    } else {
        authButtons?.classList.remove('hidden');
        userMenu?.classList.add('hidden');
    }
}

/* ── Register User ── */
async function registerUser(name, mobile, password) {
    const email = `${mobile}@agrihub.app`;
    setButtonLoading('registerSubmit', true);

    try {
        if (!supabaseClient) throw new Error('Supabase not configured');

        // Sign up — Supabase may require email confirmation depending on project settings
        const { data, error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: { full_name: name, mobile_number: mobile }
            }
        });

        if (error) throw error;

        // data.user is set immediately even if email confirmation is needed
        if (data.user) {
            localStorage.setItem('agrihub_user_name', name);

            // Try to insert profile — silently ignore if table doesn't exist yet
            try {
                await supabaseClient.from('user_profiles').insert({
                    user_id: data.user.id,
                    full_name: name,
                    mobile_number: mobile
                });
            } catch (profileErr) {
                // Profile table may not be set up yet — non-fatal
                console.warn('Could not save profile (non-fatal):', profileErr.message);
            }
        }

        // Check if session is immediately active (email confirmation disabled)
        // or if email confirmation is pending
        const isConfirmed = data.session !== null;

        if (isConfirmed) {
            // Logged in immediately
            showFormAlert('registerAlert', 'Registration successful! Welcome to AgriHub. 🎉', 'success');
            setTimeout(() => {
                closeModal('registerModal');
                updateAuthUI(data.user);
                const greetEl = document.getElementById('userGreeting');
                if (greetEl) greetEl.textContent = `👋 Hello, ${name.split(' ')[0]}`;
                showToast('Welcome to AgriHub! 🌾', 'success');
            }, 1200);
        } else {
            // Email confirmation required — but since we use fake emails,
            // tell user to disable email confirmation in Supabase dashboard
            showFormAlert(
                'registerAlert',
                '✅ Account created! Please disable "Email Confirmation" in your Supabase Dashboard → Authentication → Settings to login immediately.',
                'success'
            );
        }

    } catch (error) {
        console.error('Registration error:', error);
        let msg = 'Registration failed. Please try again.';

        if (error.message.includes('already registered') || error.message.includes('User already registered')) {
            msg = 'This mobile number is already registered. Please login instead.';
        } else if (error.message.includes('rate limit') || error.message.includes('Rate limit')) {
            msg = '⚠️ Supabase rate limit hit. Go to Supabase Dashboard → Authentication → Settings → disable "Enable email confirmations", then try again.';
        } else if (error.message.includes('not configured')) {
            msg = 'Backend not configured. Please check Supabase keys.';
        } else if (error.message.includes('Invalid API key') || error.message.includes('apikey')) {
            msg = 'Invalid Supabase API key. Please check supabase-client.js.';
        } else if (error.message.includes('Password should')) {
            msg = 'Password must be at least 6 characters long.';
        } else if (error.message) {
            msg = error.message;
        }

        showFormAlert('registerAlert', msg, 'error');
    } finally {
        setButtonLoading('registerSubmit', false);
    }
}

/* ── Login User ── */
async function loginUser(mobile, password) {
    const email = `${mobile}@agrihub.app`;
    setButtonLoading('loginSubmit', true);

    try {
        if (!supabaseClient) throw new Error('Supabase not configured');

        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;

        // Try to load profile name
        let displayName = mobile;
        try {
            const { data: profile } = await supabaseClient
                .from('user_profiles')
                .select('full_name')
                .eq('user_id', data.user.id)
                .single();
            if (profile?.full_name) displayName = profile.full_name;
        } catch (_) {
            // Profile table may not exist — use stored name
            displayName = localStorage.getItem('agrihub_user_name') || mobile;
        }

        localStorage.setItem('agrihub_user_name', displayName);
        closeModal('loginModal');
        updateAuthUI(data.user);

        const greetEl = document.getElementById('userGreeting');
        if (greetEl) greetEl.textContent = `👋 Hello, ${displayName.split(' ')[0]}`;
        showToast('Logged in successfully! 🌾', 'success');

    } catch (error) {
        console.error('Login error:', error);
        let msg = 'Invalid mobile number or password. Please try again.';

        if (error.message.includes('not configured')) {
            msg = 'Backend not configured. Please check Supabase keys.';
        } else if (error.message.includes('Email not confirmed')) {
            msg = 'Email not confirmed. Disable "Email Confirmation" in Supabase Dashboard → Authentication → Settings.';
        } else if (error.message.includes('Invalid login credentials')) {
            msg = 'Wrong mobile number or password. Please try again.';
        } else if (error.message) {
            msg = error.message;
        }

        showFormAlert('loginAlert', msg, 'error');
    } finally {
        setButtonLoading('loginSubmit', false);
    }
}

/* ── Logout ── */
async function logoutUser() {
    if (supabaseClient) {
        await supabaseClient.auth.signOut();
    }
    localStorage.removeItem('agrihub_user_name');
    updateAuthUI(null);
    showToast('Logged out successfully.', 'info');
    if (window.location.pathname.includes('dashboard')) {
        window.location.href = 'index.html';
    }
}

/* ── Form Event Listeners ── */
function initAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logoutBtn');

    // Login form
    loginForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const mobile = document.getElementById('loginMobile').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!validateMobile(mobile)) {
            showFieldError('loginMobile', 'Enter a valid 10-digit mobile number starting with 6-9');
            valid = false;
        } else { clearFieldError('loginMobile'); }

        if (!validatePassword(password)) {
            showFieldError('loginPassword', 'Password must be at least 6 characters');
            valid = false;
        } else { clearFieldError('loginPassword'); }

        if (valid) loginUser(mobile, password);
    });

    // Register form
    registerForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const name = document.getElementById('registerName').value.trim();
        const mobile = document.getElementById('registerMobile').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const terms = document.getElementById('registerTerms')?.checked;

        if (!validateName(name)) {
            showFieldError('registerName', 'Name must be at least 3 characters, letters only');
            valid = false;
        } else { clearFieldError('registerName'); }

        if (!validateMobile(mobile)) {
            showFieldError('registerMobile', 'Enter a valid 10-digit mobile number starting with 6-9');
            valid = false;
        } else { clearFieldError('registerMobile'); }

        if (!validatePassword(password)) {
            showFieldError('registerPassword', 'Password must be at least 6 characters');
            valid = false;
        } else { clearFieldError('registerPassword'); }

        if (password !== confirmPassword) {
            showFieldError('registerConfirmPassword', 'Passwords do not match');
            valid = false;
        } else { clearFieldError('registerConfirmPassword'); }

        if (!terms) {
            showFormAlert('registerAlert', 'Please accept the Terms of Service.', 'error');
            valid = false;
        }

        if (valid) registerUser(name, mobile, password);
    });

    // Real-time validation on blur
    document.getElementById('loginMobile')?.addEventListener('blur', function () {
        if (this.value && !validateMobile(this.value.trim())) showFieldError('loginMobile', 'Enter a valid 10-digit number starting with 6-9');
        else if (this.value) clearFieldError('loginMobile');
    });
    document.getElementById('loginPassword')?.addEventListener('blur', function () {
        if (this.value && !validatePassword(this.value)) showFieldError('loginPassword', 'Minimum 6 characters');
        else if (this.value) clearFieldError('loginPassword');
    });
    document.getElementById('registerName')?.addEventListener('blur', function () {
        if (this.value && !validateName(this.value.trim())) showFieldError('registerName', 'Letters and spaces only, min 3 chars');
        else if (this.value) clearFieldError('registerName');
    });
    document.getElementById('registerMobile')?.addEventListener('blur', function () {
        if (this.value && !validateMobile(this.value.trim())) showFieldError('registerMobile', 'Enter a valid 10-digit number starting with 6-9');
        else if (this.value) clearFieldError('registerMobile');
    });
    document.getElementById('registerPassword')?.addEventListener('blur', function () {
        if (this.value && !validatePassword(this.value)) showFieldError('registerPassword', 'Minimum 6 characters');
        else if (this.value) clearFieldError('registerPassword');
    });
    document.getElementById('registerConfirmPassword')?.addEventListener('blur', function () {
        const pw = document.getElementById('registerPassword')?.value;
        if (this.value && this.value !== pw) showFieldError('registerConfirmPassword', 'Passwords do not match');
        else if (this.value) clearFieldError('registerConfirmPassword');
    });

    // Logout
    logoutBtn?.addEventListener('click', logoutUser);
    document.getElementById('dashLogout')?.addEventListener('click', logoutUser);
}
