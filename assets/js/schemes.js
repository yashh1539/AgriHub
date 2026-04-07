/* ═══════════════════════════════════════════════
   AgriHub — Government Schemes Data & Logic
   Includes bookmark/save to Supabase saved_schemes
   ═══════════════════════════════════════════════ */

const governmentSchemes = [
    { id: 1,  title: "PM-Kisan Samman Nidhi",           category: "subsidy",    icon: "🌾", description: "₹6,000 per year income support to all landholding farmers' families, transferred in 3 installments of ₹2,000 directly to bank accounts.",                                                                              benefit: "₹6,000/year",                  eligibility: "All landholding farmers",                      ministry: "Ministry of Agriculture",                     link: "https://www.pmkisan.gov.in/",                                          badge: "Popular" },
    { id: 2,  title: "PM Fasal Bima Yojana",             category: "insurance",  icon: "🛡️", description: "Crop insurance providing financial support to farmers when crops fail due to unforeseen events like natural calamities, pests, and diseases.",                                                                         benefit: "Up to full sum insured",        eligibility: "All farmers growing notified crops",           ministry: "Ministry of Agriculture",                     link: "https://pmfby.gov.in/",                                                badge: "Important" },
    { id: 3,  title: "PM-KUSUM Scheme",                  category: "technology", icon: "☀️", description: "Solar pump installation with 60% central + state subsidy for irrigation. Helps farmers reduce electricity costs and earn extra income by selling solar power.",                                                        benefit: "60% subsidy on solar pumps",   eligibility: "Individual farmers, FPOs, Cooperatives",      ministry: "Ministry of New and Renewable Energy",        link: "https://mnre.gov.in/solar/schemes/",                                   badge: "New" },
    { id: 4,  title: "e-NAM (Electronic NAM)",           category: "market",     icon: "🏪", description: "Online national agricultural marketplace connecting farmers directly to buyers across India for transparent price discovery and better market access.",                                                                  benefit: "Better price discovery",       eligibility: "All farmers with registered produce",          ministry: "Ministry of Agriculture",                     link: "https://enam.gov.in/",                                                 badge: null },
    { id: 5,  title: "Kisan Credit Card (KCC)",          category: "credit",     icon: "💳", description: "Short-term credit for crop cultivation needs at subsidized interest rates of 4-7% per annum. Covers seeds, fertilizers, pesticides, and other farm expenses.",                                                       benefit: "Credit @ 4-7% interest",      eligibility: "All farmers, sharecroppers",                   ministry: "Ministry of Finance (via NABARD)",            link: "https://www.nabard.org/content1.aspx?id=593",                          badge: null },
    { id: 6,  title: "Soil Health Card Scheme",          category: "technology", icon: "🧪", description: "Free soil testing and customized fertilizer recommendations through Soil Health Cards (SHC) issued by state agriculture departments every 2 years.",                                                                   benefit: "Free soil testing",            eligibility: "All farmers",                                  ministry: "Ministry of Agriculture",                     link: "https://soilhealth.dac.gov.in/",                                       badge: null },
    { id: 7,  title: "National Agriculture Market",      category: "market",     icon: "🌐", description: "Integration of all state APMCs for single national market, enabling pan-India trade of agri-commodities with unified market fees and procedures.",                                                                     benefit: "Pan-India market access",      eligibility: "Licensed traders and farmers",                 ministry: "Ministry of Agriculture",                     link: "https://enam.gov.in/",                                                 badge: null },
    { id: 8,  title: "PMKSY (Irrigation)",               category: "subsidy",    icon: "💧", description: "Har Khet Ko Pani — extends irrigation coverage with subsidies on micro-irrigation (drip and sprinkler) at 55% (general) to 45% (large farmers).",                                                                   benefit: "55% subsidy on drip/sprinkler", eligibility: "Small & marginal farmers (55%), Others (45%)", ministry: "Ministry of Jal Shakti",                      link: "https://pmksy.gov.in/",                                                badge: null },
    { id: 9,  title: "RKVY (Rashtriya Krishi Vikas Yojana)", category: "subsidy", icon: "📋", description: "Agriculture Development Scheme for enhancing investments in Agriculture and Allied Sectors, ensuring holistic development through state-specific projects.",                                                            benefit: "Project-based grants",         eligibility: "State government-approved projects",           ministry: "Ministry of Agriculture",                     link: "https://rkvy.nic.in/",                                                 badge: null },
    { id: 10, title: "National Food Security Mission",   category: "subsidy",    icon: "🍚", description: "Area expansion and productivity enhancement of rice, wheat, pulses, coarse cereals and nutri-cereals. Provides quality seeds and modern farm implements.",                                                             benefit: "Subsidized seeds & implements", eligibility: "Farmers in targeted districts",                ministry: "Ministry of Agriculture",                     link: "https://nfsm.gov.in/",                                                 badge: null },
    { id: 11, title: "Agri Infrastructure Fund",         category: "credit",     icon: "🏗️", description: "₹1 lakh crore medium-long term financing facility for post-harvest management infrastructure including cold storage, warehouses, processing units.",                                                                  benefit: "Loans at 3% interest subsidy", eligibility: "FPOs, SHGs, Agri-entrepreneurs, Cooperatives", ministry: "Ministry of Agriculture",                     link: "https://agriinfra.dac.gov.in/",                                        badge: "New" },
    { id: 12, title: "Paramparagat Krishi Vikas Yojana", category: "subsidy",    icon: "🌿", description: "Organic farming promotion scheme — ₹50,000 per hectare over 3 years for transitioning to certified organic farming with market linkage support.",                                                                    benefit: "₹50,000/hectare over 3 years", eligibility: "Farmers willing to adopt organic farming",     ministry: "Ministry of Agriculture",                     link: "https://pgsindia-ncof.gov.in/PKVY/Index.aspx",                         badge: null },
    { id: 13, title: "PM Kisan Maandhan Yojana",         category: "subsidy",    icon: "👴", description: "Pension scheme for small and marginal farmers — ₹3,000/month pension after age 60 with equal contribution from government during working years.",                                                                    benefit: "₹3,000/month pension at 60",  eligibility: "Farmers aged 18-40, landholding <2 ha",        ministry: "Ministry of Agriculture",                     link: "https://maandhan.in/",                                                 badge: null },
    { id: 14, title: "National Horticulture Mission",    category: "subsidy",    icon: "🍎", description: "Holistic development of horticulture sector with subsidy on establishment of orchards, greenhouses, shade nets, and micro-irrigation for fruits and vegetables.",                                                     benefit: "25-50% subsidy on infrastructure", eligibility: "Horticulture farmers",                      ministry: "Ministry of Agriculture",                     link: "https://nhm.nic.in/",                                                  badge: null },
    { id: 15, title: "PMFME (Food Processing)",          category: "technology", icon: "🏭", description: "PM Formalization of Micro Food Processing Enterprises — credit-linked subsidy at 35% (max ₹10 lakh) for individual micro food processing units.",                                                                    benefit: "35% subsidy (max ₹10 lakh)",  eligibility: "Micro food processing enterprises",            ministry: "Ministry of Food Processing Industries",      link: "https://pmfme.mofpi.gov.in/",                                          badge: "New" }
];

/* ── Track saved scheme IDs for this session ── */
const savedSchemeIds = new Set();

/* ── Load already-saved schemes from Supabase on page load ── */
async function loadSavedSchemeIds() {
    try {
        if (!supabaseClient) return;
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session?.user) return;

        const { data, error } = await supabaseClient
            .from('saved_schemes')
            .select('scheme_name')
            .eq('user_id', session.user.id);

        if (!error && data) {
            data.forEach(row => savedSchemeIds.add(row.scheme_name));
            // Update button states for already-saved schemes
            document.querySelectorAll('.btn-save-scheme').forEach(btn => {
                if (savedSchemeIds.has(btn.dataset.schemeName)) {
                    btn.textContent = '✅ Saved';
                    btn.disabled = true;
                    btn.classList.add('saved');
                }
            });
        }
    } catch (e) {
        console.warn('[AgriHub] Could not load saved scheme IDs:', e.message);
    }
}

/* ── Save a scheme to Supabase ── */
async function saveScheme(scheme, btn) {
    try {
        if (!supabaseClient) {
            showToast('Please login to save schemes.', 'error');
            return;
        }
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session?.user) {
            showToast('Please login to save schemes. 🔐', 'error');
            return;
        }

        btn.textContent = '⏳ Saving...';
        btn.disabled = true;

        const { error } = await supabaseClient.from('saved_schemes').insert({
            user_id:          session.user.id,
            scheme_name:      scheme.title,
            scheme_description: scheme.description,
            apply_url:        scheme.link
        });

        if (error) {
            if (error.message?.includes('duplicate') || error.code === '23505') {
                btn.textContent = '✅ Saved';
                btn.classList.add('saved');
                showToast('Already saved!', 'info');
            } else {
                btn.textContent = '🔖 Save';
                btn.disabled = false;
                console.warn('[AgriHub] Could not save scheme:', error.message);
                showToast('Could not save scheme. Try again.', 'error');
            }
        } else {
            btn.textContent = '✅ Saved';
            btn.classList.add('saved');
            savedSchemeIds.add(scheme.title);
            showToast(`"${scheme.title}" saved to dashboard! 🏛️`, 'success');
        }
    } catch (e) {
        btn.textContent = '🔖 Save';
        btn.disabled = false;
        console.warn('[AgriHub] Save scheme error:', e.message);
        showToast('Could not save scheme. Please try again.', 'error');
    }
}

function renderSchemes(schemes) {
    const grid = document.getElementById('schemesGrid');
    if (!grid) return;
    grid.innerHTML = schemes.map(s => `
    <div class="scheme-card" data-category="${s.category}">
      <div class="scheme-card-header">
        <span class="scheme-icon">${s.icon}</span>
        ${s.badge ? `<span class="scheme-badge scheme-badge--${s.badge}">${s.badge}</span>` : ''}
      </div>
      <div class="scheme-card-body">
        <h3 class="scheme-title">${s.title}</h3>
        <span class="scheme-category-tag">${s.category}</span>
        <p class="scheme-desc">${s.description}</p>
        <div class="scheme-meta">
          <div class="scheme-meta-item"><span class="meta-label">Benefit: </span><span class="meta-value">${s.benefit}</span></div>
          <div class="scheme-meta-item"><span class="meta-label">Eligibility: </span><span class="meta-value">${s.eligibility}</span></div>
          <div class="scheme-meta-item"><span class="meta-label">Ministry: </span><span class="meta-value">${s.ministry}</span></div>
        </div>
      </div>
      <div class="scheme-card-footer">
        <a href="${s.link}" target="_blank" rel="noopener noreferrer" class="btn-apply-now">Apply Now →</a>
        <button class="btn-save-scheme" data-scheme-id="${s.id}" data-scheme-name="${s.title}">🔖 Save</button>
      </div>
    </div>
  `).join('');

    // Attach save button listeners
    grid.querySelectorAll('.btn-save-scheme').forEach(btn => {
        const schemeId = parseInt(btn.dataset.schemeId);
        const scheme   = governmentSchemes.find(s => s.id === schemeId);
        if (!scheme) return;

        // Mark already-saved in this session
        if (savedSchemeIds.has(scheme.title)) {
            btn.textContent = '✅ Saved';
            btn.disabled = true;
            btn.classList.add('saved');
        }

        btn.addEventListener('click', () => saveScheme(scheme, btn));
    });
}

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.dataset.filter;
            document.querySelectorAll('.scheme-card').forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });
}

function initSearch() {
    const searchInput = document.getElementById('schemeSearch');
    searchInput?.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        document.querySelectorAll('.scheme-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            card.classList.toggle('hide', query && !text.includes(query));
        });
        if (query) document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderSchemes(governmentSchemes);
    initFilters();
    initSearch();
    // Load already-saved scheme IDs asynchronously (updates button states after render)
    loadSavedSchemeIds();
});
