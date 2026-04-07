/* ═══════════════════════════════════════════════
   AgriHub — Fertilizer Calculator Logic
   Saves results to Supabase fertilizer_calculations
   ═══════════════════════════════════════════════ */

const cropDatabase = {
    wheat:       { urea: 65,  dap: 55, mop: 25, ssp: 150, zinc: 10, sulphur: 15, magnesium: 5,  organic: 2.5, name: 'Wheat' },
    rice:        { urea: 80,  dap: 45, mop: 30, ssp: 125, zinc: 12, sulphur: 10, magnesium: 4,  organic: 3.0, name: 'Rice/Paddy' },
    maize:       { urea: 75,  dap: 60, mop: 35, ssp: 165, zinc: 10, sulphur: 12, magnesium: 6,  organic: 2.0, name: 'Maize' },
    sorghum:     { urea: 55,  dap: 40, mop: 20, ssp: 110, zinc: 8,  sulphur: 10, magnesium: 4,  organic: 2.0, name: 'Sorghum/Jowar' },
    bajra:       { urea: 45,  dap: 35, mop: 20, ssp: 96,  zinc: 8,  sulphur: 10, magnesium: 3,  organic: 1.5, name: 'Bajra' },
    chickpea:    { urea: 20,  dap: 55, mop: 20, ssp: 150, zinc: 8,  sulphur: 20, magnesium: 5,  organic: 1.5, name: 'Chickpea/Chana' },
    lentil:      { urea: 18,  dap: 45, mop: 18, ssp: 125, zinc: 7,  sulphur: 15, magnesium: 4,  organic: 1.5, name: 'Lentil/Masoor' },
    moong:       { urea: 15,  dap: 40, mop: 15, ssp: 110, zinc: 6,  sulphur: 12, magnesium: 3,  organic: 1.0, name: 'Green Gram/Moong' },
    urad:        { urea: 15,  dap: 40, mop: 15, ssp: 110, zinc: 6,  sulphur: 12, magnesium: 3,  organic: 1.0, name: 'Black Gram/Urad' },
    soybean:     { urea: 18,  dap: 65, mop: 30, ssp: 180, zinc: 10, sulphur: 25, magnesium: 5,  organic: 2.0, name: 'Soybean' },
    tomato:      { urea: 90,  dap: 80, mop: 60, ssp: 220, zinc: 15, sulphur: 20, magnesium: 8,  organic: 4.0, name: 'Tomato' },
    onion:       { urea: 70,  dap: 60, mop: 50, ssp: 165, zinc: 12, sulphur: 25, magnesium: 6,  organic: 3.0, name: 'Onion' },
    potato:      { urea: 100, dap: 90, mop: 80, ssp: 250, zinc: 15, sulphur: 20, magnesium: 8,  organic: 5.0, name: 'Potato' },
    cabbage:     { urea: 80,  dap: 70, mop: 50, ssp: 195, zinc: 12, sulphur: 15, magnesium: 6,  organic: 3.5, name: 'Cabbage' },
    cauliflower: { urea: 85,  dap: 75, mop: 55, ssp: 210, zinc: 12, sulphur: 15, magnesium: 7,  organic: 3.5, name: 'Cauliflower' },
    sugarcane:   { urea: 150, dap: 80, mop: 60, ssp: 220, zinc: 15, sulphur: 20, magnesium: 8,  organic: 8.0, name: 'Sugarcane' },
    cotton:      { urea: 90,  dap: 70, mop: 50, ssp: 195, zinc: 12, sulphur: 30, magnesium: 6,  organic: 3.0, name: 'Cotton' },
    groundnut:   { urea: 15,  dap: 65, mop: 25, ssp: 180, zinc: 10, sulphur: 30, magnesium: 5,  organic: 2.0, name: 'Groundnut' },
    sunflower:   { urea: 55,  dap: 65, mop: 35, ssp: 180, zinc: 10, sulphur: 20, magnesium: 5,  organic: 2.5, name: 'Sunflower' },
    mustard:     { urea: 60,  dap: 50, mop: 20, ssp: 138, zinc: 8,  sulphur: 40, magnesium: 4,  organic: 2.0, name: 'Mustard' }
};

function calculateFertilizer(landSize, cropKey) {
    const crop = cropDatabase[cropKey];
    if (!crop) return null;
    return {
        urea:      Math.round(crop.urea * landSize),
        dap:       Math.round(crop.dap * landSize),
        mop:       Math.round(crop.mop * landSize),
        ssp:       Math.round(crop.ssp * landSize),
        zinc:      Math.round(crop.zinc * landSize),
        sulphur:   Math.round(crop.sulphur * landSize),
        magnesium: Math.round(crop.magnesium * landSize),
        organic:   (crop.organic * landSize).toFixed(1),
        cropName:  crop.name
    };
}

/* ── Save calculation to Supabase ── */
async function saveCalculationToSupabase(cropName, landSize, result) {
    try {
        if (!supabaseClient) return;
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session?.user) return; // Not logged in — skip silently

        const { error } = await supabaseClient.from('fertilizer_calculations').insert({
            user_id:    session.user.id,
            crop_name:  cropName,
            land_size:  landSize,
            land_unit:  'acres',
            nitrogen:   result.urea,      // Urea is the primary N source (kg)
            phosphorus: result.dap,       // DAP is the primary P source (kg)
            potassium:  result.mop,       // MOP is the primary K source (kg)
            notes:      `SSP: ${result.ssp}kg | Zinc: ${result.zinc}kg | Sulphur: ${result.sulphur}kg | Organic: ${result.organic}t`
        });

        if (error) {
            console.warn('[AgriHub] Could not save calculation:', error.message);
        } else {
            showToast('Calculation saved to your dashboard! 📊', 'success');
        }
    } catch (e) {
        console.warn('[AgriHub] Save calculation error:', e.message);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form      = document.getElementById('fertilizerForm');
    const results   = document.getElementById('fertilizerResults');
    const resetBtn  = document.getElementById('resetCalculator');

    form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const landSize = parseFloat(document.getElementById('landSize').value);
        const cropKey  = document.getElementById('cropSelect').value;

        if (!landSize || landSize <= 0) {
            showToast('Please enter a valid land size.', 'error');
            return;
        }
        if (!cropKey) {
            showToast('Please select a crop.', 'error');
            return;
        }

        const result = calculateFertilizer(landSize, cropKey);
        if (!result) return;

        // Populate results
        document.getElementById('resultsLand').textContent    = landSize;
        document.getElementById('resultsCrop').textContent    = result.cropName;
        document.getElementById('res-urea').textContent       = result.urea + ' kg';
        document.getElementById('res-dap').textContent        = result.dap + ' kg';
        document.getElementById('res-mop').textContent        = result.mop + ' kg';
        document.getElementById('res-ssp').textContent        = result.ssp + ' kg';
        document.getElementById('res-zinc').textContent       = result.zinc + ' kg';
        document.getElementById('res-sulphur').textContent    = result.sulphur + ' kg';
        document.getElementById('res-magnesium').textContent  = result.magnesium + ' kg';
        document.getElementById('res-organic').textContent    = result.organic + ' tonnes';

        // Show results with animation
        results.classList.remove('hidden');
        results.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast('Calculation complete! 🧪', 'success');

        // Save to Supabase in background
        await saveCalculationToSupabase(result.cropName, landSize, result);
    });

    resetBtn?.addEventListener('click', () => {
        form.reset();
        results.classList.add('hidden');
        window.scrollTo({ top: form.offsetTop - 100, behavior: 'smooth' });
    });
});
