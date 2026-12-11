const DEFAULT_PANTRY = ["patates", "sogan", "havuc", "pirinc", "makarna", "salca", "zeytinyagi", "yumurta"];

// Sayfa açıldığında kiler listesini kategorilere göre oluştur
function initPantry() {
    const container = document.getElementById("pantryCategories");
    const grouped = {};

    Object.entries(MARKET_CATALOG).forEach(([key, item]) => {
        if (!grouped[item.cat]) grouped[item.cat] = [];
        grouped[item.cat].push({ key, ...item });
    });

    container.innerHTML = Object.entries(grouped).map(([cat, items]) => `
        <div class="pantry-cat">
            <h4>${cat}</h4>
            <div class="chip-grid">
                ${items.map(i => `
                    <button class="chip ${DEFAULT_PANTRY.includes(i.key) ? 'active' : ''}" data-item="${i.key}">
                        ${i.name}
                    </button>
                `).join('')}
            </div>
        </div>
    `).join('');

    // Tüm chip butonlarına tıklama özelliği ekle
    document.querySelectorAll(".chip").forEach(btn => {
        btn.addEventListener("click", () => btn.classList.toggle("active"));
    });

    // Yemek tarzı kartlarına tekli seçim ekle
    document.querySelectorAll(".style-card").forEach(card => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".style-card").forEach(c => c.classList.remove("active"));
            card.classList.add("active");
        });
    });
}

function generatePlan() {
    const budget = parseFloat(document.getElementById("weeklyBudget").value) || 1000;
    const personMultiplier = parseInt(document.getElementById("personCount").value) >= 4 ? 1.5 : 1;

    const ownedEquipment = Array.from(document.querySelectorAll("#equipmentList .chip.active")).map(b => b.dataset.eq);
    const ownedItems = Array.from(document.querySelectorAll("#pantryCategories .chip.active")).map(b => b.dataset.item);
    const selectedStyle = document.querySelector("#mealStyleList .style-card.active")?.dataset.style || "all";

    // Ekipman ve yemek tarzına göre tarifleri filtrele
    let filteredRecipes = RECIPES.filter(r => {
        const hasEq = r.equipment.some(eq => ownedEquipment.includes(eq));
        const matchesStyle = selectedStyle === "all" || r.style.includes(selectedStyle);
        return hasEq && matchesStyle;
    });

    if (filteredRecipes.length === 0) {
        filteredRecipes = RECIPES;
    }

    // Tüm seçilen tarifler için eksik malzemeleri topla
    const allMissingSet = new Set();
    const evaluatedRecipes = filteredRecipes.map(recipe => {
        const missing = recipe.items.filter(k => !ownedItems.includes(k));
        missing.forEach(m => allMissingSet.add(m));

        // En ucuz market üzerinden tarifin eksik maliyeti
        let minRecipeCost = 0;
        missing.forEach(mKey => {
            const p = MARKET_CATALOG[mKey].prices;
            const lowest = Math.min(p.SOK, p.BIM, p.A101, p.MIGROS, p.CAGDAS);
            minRecipeCost += Math.round(lowest * personMultiplier);
        });

        return { ...recipe, missing, minRecipeCost };
    }).sort((a, b) => a.minRecipeCost - b.minRecipeCost);

    // 5 Market için toplam eksik alışveriş sepeti maliyeti
    const markets = [
        { code: "BIM", label: "BİM" },
        { code: "SOK", label: "ŞOK" },
        { code: "A101", label: "A101" },
        { code: "CAGDAS", label: "Çağdaş Market" },
        { code: "MIGROS", label: "Migros" }
    ];

    const missingArray = Array.from(allMissingSet);
    const marketTotals = markets.map(m => {
        let total = 0;
        missingArray.forEach(itemKey => {
            total += Math.round(MARKET_CATALOG[itemKey].prices[m.code] * personMultiplier);
        });
        return { ...m, total };
    }).sort((a, b) => a.total - b.total);

    const bestMarket = marketTotals[0];
    const remainingBudget = budget - bestMarket.total;

    // Sonuçları ekrana bas
    const resultsSec = document.getElementById("resultsSection");
    resultsSec.style.display = "block";

    document.getElementById("marketComparisonBox").innerHTML = `
        <h3>5 Market Eksik Alışveriş Sepeti Karşılaştırması (${missingArray.length} Eksik Ürün)</h3>
        <p style="color:#9ca3af; font-size:0.92rem; margin-top:0.3rem;">
            Evdeki malzemeler düşüldükten sonra önerilen menülerin tüm eksiklerini tamamlamak için en hesaplı adres: 
            <strong style="color:#f59e0b;">${bestMarket.label} (${bestMarket.total} TL)</strong>. 
            Haftalık ${budget} TL bütçenden geriye <strong style="color:#10b981;">${remainingBudget} TL</strong> kalıyor.
        </p>
        <div class="market-bars">
            ${marketTotals.map((m, idx) => `
                <div class="market-pill ${idx === 0 ? 'cheapest' : ''}">
                    <span class="m-name">${m.label} ${idx === 0 ? '★' : ''}</span>
                    <span class="m-price">${m.total} TL</span>
                </div>
            `).join('')}
        </div>
    `;

    document.getElementById("recipesOutput").innerHTML = evaluatedRecipes.map(r => `
        <div class="recipe-card">
            <div>
                <div class="recipe-top">
                    <span class="r-badge">${r.equipment.join(" / ").toUpperCase()}</span>
                    <span class="r-cost">${r.minRecipeCost === 0 ? 'Evdeki Malzemelerle Ücretsiz!' : 'Min. Eksik: ' + r.minRecipeCost + ' TL'}</span>
                </div>
                <h3>${r.name}</h3>
                <p style="font-size:0.88rem; color:#9ca3af; margin-top:0.4rem;">${r.desc}</p>
                <ul class="ing-list">
                    ${r.items.map(k => {
                        const isOwned = ownedItems.includes(k);
                        const itemObj = MARKET_CATALOG[k];
                        const minP = Math.min(...Object.values(itemObj.prices));
                        return `
                            <li class="${isOwned ? 'ing-have' : 'ing-buy'}">
                                <span>${isOwned ? '✓' : '+'} ${itemObj.name}</span>
                                <span>${isOwned ? 'Evde Var' : '~' + minP + ' TL'}</span>
                            </li>
                        `;
                    }).join('')}
                </ul>
            </div>
            <div class="market-breakdown">
                <strong>Market Bazlı Eksik Maliyeti:</strong><br>
                BİM: ${calcRecipeMarket(r.missing, 'BIM', personMultiplier)} TL • 
                ŞOK: ${calcRecipeMarket(r.missing, 'SOK', personMultiplier)} TL • 
                A101: ${calcRecipeMarket(r.missing, 'A101', personMultiplier)} TL • 
                Çağdaş: ${calcRecipeMarket(r.missing, 'CAGDAS', personMultiplier)} TL • 
                Migros: ${calcRecipeMarket(r.missing, 'MIGROS', personMultiplier)} TL
            </div>
        </div>
    `).join('');

    resultsSec.scrollIntoView({ behavior: "smooth" });
}

function calcRecipeMarket(missingKeys, marketCode, mult) {
    return missingKeys.reduce((sum, k) => sum + Math.round(MARKET_CATALOG[k].prices[marketCode] * mult), 0);
}

initPantry();
