document.addEventListener('DOMContentLoaded', () => {
    // --- 1. DEFINISI DATA RESEP DAN BAHAN ---
    const allIngredients = [
        'Nasi', 'Kimchi', 'Daging Sapi', 'Daging Ayam', 'Telur', 'Tahu', 'Mie',
        'Gochujang (Pasta Cabai)', 'Gochugaru (Bubuk Cabai)', 'Kecap Asin',
        'Minyak Wijen', 'Bawang Putih', 'Bawang Bombay', 'Daun Bawang',
        'Kentang', 'Zukini', 'Jamur', 'Rumput Laut'
    ];

    // Daftar Resep Korea (diperlukan minimal 3-5 bahan untuk resep yang lebih kompleks)
    const recipes = [
        {
            name: 'Kimchi Jjigae (Sup Kimchi)',
            description: 'Sup pedas yang populer dan hangat dengan kimchi, tahu, dan daging. Sempurna untuk hari dingin.',
            requiredIngredients: ['Kimchi', 'Tahu', 'Daging Sapi', 'Bawang Putih', 'Gochugaru (Bubuk Cabai)'],
            emoji: '🍲'
        },
        {
            name: 'Bibimbap (Nasi Campur)',
            description: 'Nasi hangat dengan berbagai topping sayuran, daging, telur, dan saus gochujang yang lezat.',
            requiredIngredients: ['Nasi', 'Telur', 'Daging Sapi', 'Bawang Bombay', 'Gochujang (Pasta Cabai)', 'Minyak Wijen'],
            emoji: '🍚'
        },
        {
            name: 'Japchae (Soun Tumis)',
            description: 'Mie kaca (soun) yang ditumis dengan sayuran dan daging, dibumbui dengan kecap asin dan minyak wijen.',
            requiredIngredients: ['Mie', 'Daging Sapi', 'Bawang Bombay', 'Kecap Asin', 'Minyak Wijen', 'Jamur'],
            emoji: '🥢'
        },
        {
            name: 'Bulgogi (Daging Sapi Panggang Manis)',
            description: 'Irisan tipis daging sapi yang direndam dalam saus manis berbahan dasar kecap asin, sering disajikan dengan nasi.',
            requiredIngredients: ['Daging Sapi', 'Kecap Asin', 'Bawang Putih', 'Nasi'],
            emoji: '🥩'
        },
        {
            name: 'Tteokbokki (Kue Beras Pedas)',
            description: 'Kue beras kenyal yang dimasak dalam saus pedas manis kental berbahan dasar gochujang.',
            requiredIngredients: ['Gochujang (Pasta Cabai)', 'Daun Bawang'], // Sederhanakan untuk demonstrasi
            emoji: '🌶️'
        },
        {
            name: 'Gyeran Mari (Telur Gulung Korea)',
            description: 'Telur dadar gulung yang lembut, seringkali dicampur dengan sayuran cincang.',
            requiredIngredients: ['Telur', 'Daun Bawang'],
            emoji: '🍳'
        },
        {
            name: 'Ramyeon (Mie Instan Korea)',
            description: 'Versi instan yang cepat, bisa ditambahkan telur, daun bawang, atau kimchi untuk kenikmatan maksimal.',
            requiredIngredients: ['Mie', 'Telur'], // Asumsi mie = ramyeon
            emoji: '🍜'
        },
        {
            name: 'Dubu Kimchi (Tahu Kimchi)',
            description: 'Hidangan sederhana tahu rebus/kukus yang disajikan dengan tumisan kimchi dan sedikit daging.',
            requiredIngredients: ['Tahu', 'Kimchi'],
            emoji: '🌱'
        }
    ];

    // --- 2. ELEMEN DOM ---
    const bahanButton = document.getElementById('bahan-button');
    const ingredientsSection = document.getElementById('ingredients-section');
    const ingredientsContainer = document.getElementById('ingredients-container');
    const findRecipesButton = document.getElementById('find-recipes-button');
    const recipesSection = document.getElementById('recipes-section');
    const recipesContainer = document.getElementById('recipes-container');
    const noRecipesSection = document.getElementById('no-recipes-section');

    let selectedIngredients = new Set();

    // --- 3. FUNGSI UTAMA ---

    /**
     * Menghasilkan tombol bahan-bahan dan menambahkannya ke DOM.
     */
    function renderIngredients() {
        ingredientsContainer.innerHTML = ''; // Kosongkan container
        allIngredients.forEach(ingredient => {
            const item = document.createElement('div');
            item.classList.add('ingredient-item');
            item.textContent = ingredient;
            item.dataset.ingredient = ingredient;

            item.addEventListener('click', () => toggleIngredient(ingredient, item));
            ingredientsContainer.appendChild(item);
        });
    }

    /**
     * Menambah/menghapus bahan yang dipilih dan memperbarui tampilan tombol.
     * @param {string} ingredient Nama bahan.
     * @param {HTMLElement} element Elemen DOM bahan.
     */
    function toggleIngredient(ingredient, element) {
        if (selectedIngredients.has(ingredient)) {
            selectedIngredients.delete(ingredient);
            element.classList.remove('selected');
        } else {
            selectedIngredients.add(ingredient);
            element.classList.add('selected');
        }

        // Aktifkan/Nonaktifkan tombol 'Cari Resep'
        findRecipesButton.disabled = selectedIngredients.size === 0;
    }

    /**
     * Memfilter resep berdasarkan bahan yang dipilih.
     */
    function findRecipes() {
        const selectedArray = Array.from(selectedIngredients);

        const matchingRecipes = recipes.filter(recipe => {
            // Cek apakah SEMUA requiredIngredients ada di selectedIngredients
            return recipe.requiredIngredients.every(req => selectedArray.includes(req));
        });

        renderRecipes(matchingRecipes);
    }

    /**
     * Menampilkan resep yang cocok ke DOM.
     * @param {Array<Object>} matchingRecipes Daftar resep yang cocok.
     */
    function renderRecipes(matchingRecipes) {
        recipesContainer.innerHTML = '';
        recipesSection.classList.remove('hidden');
        noRecipesSection.classList.add('hidden');

        if (matchingRecipes.length === 0) {
            recipesSection.classList.add('hidden');
            noRecipesSection.classList.remove('hidden');
            return;
        }

        matchingRecipes.forEach(recipe => {
            const card = document.createElement('div');
            card.classList.add('recipe-card');

            // List bahan yang dimiliki dari resep ini
            const ingredientsListHtml = recipe.requiredIngredients
                .map(ing => `<li>${ing}</li>`)
                .join('');

            card.innerHTML = `
                <h4>${recipe.emoji} ${recipe.name}</h4>
                <p>${recipe.description}</p>
                <strong>Bahan Utama yang Dibutuhkan:</strong>
                <ul>
                    ${ingredientsListHtml}
                </ul>
            `;
            recipesContainer.appendChild(card);
        });
    }

    // --- 4. PENANGAN KEJADIAN (EVENT LISTENERS) ---

    // 1. Tombol 'Pilih Bahan'
    bahanButton.addEventListener('click', () => {
        ingredientsSection.classList.toggle('hidden');
        // Gulir ke bagian bahan agar pengguna langsung melihat pilihan
        ingredientsSection.scrollIntoView({ behavior: 'smooth' });
    });

    // 2. Tombol 'Cari Resep'
    findRecipesButton.addEventListener('click', findRecipes);

    // --- 5. INISIALISASI ---
    renderIngredients();
});