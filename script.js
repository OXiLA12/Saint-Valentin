// Popular Jellycat plushies for the cute gallery (when clicking "Oui")
// Using LOCAL Jellycat images downloaded by user
const jellycatGalleryItems = [
    {
        name: 'Bashful Bunny',
        image: 'images/bashful-beige-bunny-medium-jellycat-324741_OA.jpg',
        emoji: '🐰',
        fallback: '🐰'
    },
    {
        name: 'Amuseable Croissant',
        image: 'images/A6C__09561.1757445889.jpg',
        emoji: '🥐',
        fallback: '🥐'
    },
    {
        name: 'Amuseable Avocado',
        image: 'images/jellycat-amuseable-avocat-petit.jpg',
        emoji: '🥑',
        fallback: '🥑'
    },
    {
        name: 'Blossom Bunny',
        image: 'images/bouf5.jpg',
        emoji: '🌸',
        fallback: '🌸'
    },
    {
        name: 'Bartholomew Bear',
        image: 'images/BARM3BR__78679.jpg',
        emoji: '🧸',
        fallback: '🧸'
    },
    {
        name: 'Fuddlewuddle Puppy',
        image: 'images/bouf3.jfif',
        emoji: '🐶',
        fallback: '🐶'
    }
];

// Captcha items with LOCAL Jellycat images (for "Non" button)
const captchaItems = [
    // Real Jellycat plushies (correct answers)
    {
        type: 'jellycat',
        image: 'images/bashful-beige-bunny-medium-jellycat-324741_OA.jpg',
        alt: 'Bashful Bunny Jellycat',
        fallback: '🐰'
    },
    {
        type: 'jellycat',
        image: 'images/jellycat-amuseable-avocat-petit.jpg',
        alt: 'Amuseable Avocado Jellycat',
        fallback: '🥑'
    },
    {
        type: 'jellycat',
        image: 'images/bouf5.jpg',
        alt: 'Blossom Bunny Jellycat',
        fallback: '🌸'
    },
    {
        type: 'jellycat',
        image: 'images/BARM3BR__78679.jpg',
        alt: 'Bartholomew Bear Jellycat',
        fallback: '🧸'
    },
    // Random objects (wrong answers)
    {
        type: 'random',
        image: 'images/images.jpg',
        alt: 'Objet aléatoire',
        fallback: '🪨'
    },
    {
        type: 'random',
        image: 'images/bouf.jfif',
        alt: 'Objet aléatoire',
        fallback: '🥦'
    },
    {
        type: 'random',
        image: 'images/bouf4.jfif',
        alt: 'Objet aléatoire',
        fallback: '🌵'
    },
    {
        type: 'random',
        image: 'images/A6C__09561.1757445889.jpg',
        alt: 'Croissant (piège!)',
        fallback: '🥐'
    },
    {
        type: 'random',
        image: 'images/bouf3.jfif',
        alt: 'Chiot (piège!)',
        fallback: '🐶'
    }
];

// Shuffle array function
function shuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// State management
let selectedCaptchaItems = [];
let captchaCompleted = false;
let selectedJellycat = null;
let currentCaptchaStep = 1;

// Initialize floating hearts
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartSymbols = ['💕', '💖', '💗', '💓', '💝', '❤️'];

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(heart);
    }
}

// Initialize Jellycat gallery (for "Oui" button)
function initializeJellycatGallery() {
    const gallery = document.getElementById('jellycatGallery');

    jellycatGalleryItems.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'jellycat-card';
        card.dataset.index = index;

        const imageContainer = document.createElement('div');
        imageContainer.className = 'jellycat-card-image-container';

        const img = document.createElement('img');
        img.className = 'jellycat-card-image';
        img.src = item.image;
        img.alt = item.name;

        // Fallback to emoji if image fails
        img.onerror = function () {
            imageContainer.innerHTML = `<span style="font-size: 5rem; display: flex; align-items: center; justify-content: center; height: 100%;">${item.emoji}</span>`;
        };

        imageContainer.appendChild(img);

        const name = document.createElement('div');
        name.className = 'jellycat-card-name';
        name.textContent = item.name;

        card.appendChild(imageContainer);
        card.appendChild(name);

        // Click handler
        card.addEventListener('click', () => handleJellycatSelection(card, item, index));

        gallery.appendChild(card);
    });
}

// Handle Jellycat selection from gallery
function handleJellycatSelection(card, item, index) {
    // Remove previous selection
    document.querySelectorAll('.jellycat-card').forEach(c => c.classList.remove('selected'));

    // Select this card
    card.classList.add('selected');
    selectedJellycat = item;

    const messageEl = document.getElementById('jellycatChoiceMessage');
    const confirmBtn = document.getElementById('btnConfirmJellycat');

    messageEl.textContent = `Excellent choix Loane ! ${item.emoji} ${item.name} t'attend ! 💕`;
    confirmBtn.style.display = 'block';
}

// === CAPTCHA LOGIC ===

// Step 1: Initialize checkbox captcha
function initializeCaptchaCheckbox() {
    const checkbox = document.getElementById('captchaCheckbox');
    const checkmark = document.getElementById('checkmark');
    const spinner = document.getElementById('spinner');

    checkbox.addEventListener('click', () => {
        // Show spinner
        spinner.classList.add('show');

        // Simulate verification delay
        setTimeout(() => {
            spinner.classList.remove('show');
            checkmark.classList.add('show');
            checkmark.textContent = '✓';

            // After a moment, show the challenge
            setTimeout(() => {
                showCaptchaChallenge();
            }, 800);
        }, 1500);
    });
}

// Step 2: Show the grid challenge
function showCaptchaChallenge() {
    document.getElementById('captchaStep1').style.display = 'none';
    document.getElementById('captchaStep2').style.display = 'block';
    currentCaptchaStep = 2;
    initializeCaptchaGrid();
}

// Initialize captcha grid
function initializeCaptchaGrid() {
    const grid = document.getElementById('captchaGrid');
    grid.innerHTML = ''; // Clear any existing items
    const shuffledItems = shuffle(captchaItems);

    shuffledItems.forEach((item, index) => {
        const gridItem = document.createElement('div');
        gridItem.className = 'grid-item';
        gridItem.dataset.type = item.type;
        gridItem.dataset.index = index;

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.alt;

        // Fallback to emoji if image fails
        img.onerror = function () {
            gridItem.innerHTML = `<span style="font-size: 3rem;">${item.fallback}</span>`;
        };

        gridItem.appendChild(img);

        // Click handler
        gridItem.addEventListener('click', () => handleGridItemClick(gridItem));

        grid.appendChild(gridItem);
    });
}

// Handle grid item click in captcha
function handleGridItemClick(gridItem) {
    if (captchaCompleted) return;

    const type = gridItem.dataset.type;
    const index = gridItem.dataset.index;
    const messageEl = document.getElementById('captchaMessage');

    // Toggle selection
    if (gridItem.classList.contains('selected')) {
        gridItem.classList.remove('selected');
        selectedCaptchaItems = selectedCaptchaItems.filter(i => i !== index);
        messageEl.textContent = '';
    } else {
        gridItem.classList.add('selected');
        selectedCaptchaItems.push(index);

        // Check if selected wrong item
        if (type === 'random') {
            messageEl.textContent = 'Hmm… un Jellycat ressemble-t-il vraiment à ça ?';
            setTimeout(() => {
                messageEl.textContent = '';
            }, 2000);
        }
    }
}

// Verify button handler
function verifyCaptcha() {
    const selectedGridItems = document.querySelectorAll('.grid-item.selected');
    let allJellycatsSelected = true;
    let noRandomSelected = true;

    // Check if any wrong items selected
    selectedGridItems.forEach(item => {
        if (item.dataset.type === 'random') {
            noRandomSelected = false;
        }
    });

    // Check if all jellycats selected
    const jellycatItems = document.querySelectorAll('.grid-item[data-type="jellycat"]');
    jellycatItems.forEach(item => {
        if (!item.classList.contains('selected')) {
            allJellycatsSelected = false;
        }
    });

    if (allJellycatsSelected && noRandomSelected && selectedGridItems.length === 4) {
        completeCaptcha();
    } else {
        const messageEl = document.getElementById('captchaMessage');
        messageEl.textContent = 'Essaie encore une fois. Sélectionne uniquement les Jellycat.';
        setTimeout(() => {
            messageEl.textContent = '';
        }, 3000);
    }
}

// Skip button handler
function skipCaptcha() {
    const messageEl = document.getElementById('captchaMessage');
    messageEl.textContent = 'Tu es sûre de vouloir ignorer ? 🤔';
}

// Step 3: Complete captcha and show analysis
function completeCaptcha() {
    captchaCompleted = true;

    // Hide challenge, show loading
    document.getElementById('captchaStep2').style.display = 'none';
    document.getElementById('captchaLoading').style.display = 'block';

    const loadingTextEl = document.getElementById('loadingText');

    const messages = [
        'Vérification en cours…',
        'Analyse des résultats…',
        'Résultat détecté :',
        'Loane ne veut pas vraiment dire Non.',
        'Loane veut un Jellycat.',
        'Donc Loane veut dire Oui. 💕'
    ];

    let messageIndex = 0;

    const interval = setInterval(() => {
        if (messageIndex < messages.length) {
            loadingTextEl.textContent = messages[messageIndex];
            messageIndex++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                closeCaptchaAndShowGallery();
            }, 1000);
        }
    }, 1500);
}

// Close captcha and show Jellycat gallery
function closeCaptchaAndShowGallery() {
    const captchaOverlay = document.getElementById('captchaOverlay');
    const jellycatOverlay = document.getElementById('jellycatSelectionOverlay');

    captchaOverlay.classList.remove('show');

    // Reset captcha state
    document.getElementById('captchaLoading').style.display = 'none';
    document.getElementById('captchaStep1').style.display = 'block';
    document.getElementById('checkmark').classList.remove('show');
    selectedCaptchaItems = [];
    captchaCompleted = false;
    currentCaptchaStep = 1;

    setTimeout(() => {
        jellycatOverlay.classList.add('show');
    }, 300);
}

// Show success screen with confetti
function showSuccessScreen() {
    const successOverlay = document.getElementById('successOverlay');
    const confettiContainer = document.getElementById('confetti');
    const jellycatOverlay = document.getElementById('jellycatSelectionOverlay');

    // Close jellycat gallery if open
    jellycatOverlay.classList.remove('show');

    successOverlay.classList.add('show');

    // Create confetti
    const colors = ['#ff6b9d', '#f06292', '#ffb3c6', '#fff', '#ffd9e3'];
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
        confettiContainer.appendChild(confetti);
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    initializeJellycatGallery();
    initializeCaptchaCheckbox();

    const btnYes = document.getElementById('btnYes');
    const btnNo = document.getElementById('btnNo');
    const captchaOverlay = document.getElementById('captchaOverlay');
    const jellycatOverlay = document.getElementById('jellycatSelectionOverlay');
    const btnConfirmJellycat = document.getElementById('btnConfirmJellycat');
    const btnVerify = document.getElementById('btnVerify');
    const btnSkip = document.getElementById('btnSkip');
    const captchaClose = document.getElementById('captchaClose');

    // Yes button click - show Jellycat gallery
    btnYes.addEventListener('click', () => {
        jellycatOverlay.classList.add('show');
    });

    // No button click - show captcha
    btnNo.addEventListener('click', () => {
        btnNo.classList.add('hiding');
        setTimeout(() => {
            captchaOverlay.classList.add('show');
        }, 400);
    });

    // Confirm Jellycat choice button
    btnConfirmJellycat.addEventListener('click', () => {
        showSuccessScreen();
    });

    // Captcha verify button
    btnVerify.addEventListener('click', () => {
        verifyCaptcha();
    });

    // Captcha skip button
    btnSkip.addEventListener('click', () => {
        skipCaptcha();
    });

    // Captcha close button
    captchaClose.addEventListener('click', () => {
        captchaOverlay.classList.remove('show');
        // Reset to step 1
        document.getElementById('captchaStep2').style.display = 'none';
        document.getElementById('captchaStep1').style.display = 'block';
        document.getElementById('checkmark').classList.remove('show');
        selectedCaptchaItems = [];
        currentCaptchaStep = 1;
    });
});
