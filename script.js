document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sidebar Toggling Selectors & Event Registration
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarClose = document.getElementById('sidebarClose');
    const sidebarPanel = document.getElementById('sidebarPanel');

    if(sidebarToggle && sidebarClose && sidebarPanel) {
        sidebarToggle.addEventListener('click', () => sidebarPanel.classList.remove('hidden-sidebar'));
        sidebarClose.addEventListener('click', () => sidebarPanel.classList.add('hidden-sidebar'));
    }

    // 2. Core FLAMES Calculator Form Interactivity Fields
    const btnSubmit = document.getElementById('btnSubmit');
    const btnReset = document.getElementById('btnReset');
    const formState = document.getElementById('calculatorFormState');
    const resultState = document.getElementById('calculatorResultState');

    const yourNameInput = document.getElementById('yourNameInput');
    const theirNameInput = document.getElementById('theirNameInput');
    
    const resultVideo = document.getElementById('resultVideo');
    const resultTitle = document.getElementById('resultTitle');
    const resultDescription = document.getElementById('resultDescription');
    const pillars = document.querySelectorAll('.glass-pillar');

    // 3. Complete Data Blueprint Mapping Framework (Updated Paths & Variable Names)
    const flamesMap = {
        'F': { 
            title: '🤝 Friendship', 
            video: 'resources/friendship.mp4', 
            description: 'The stars indicate a foundational bond engineered to stand the test of time, grounded entirely on pure trust, endless inside jokes, and mutual support.', 
            glowClass: 'glow-friendship' 
        },
        'L': { 
            title: '❤️ Love', 
            video: 'resources/love.mp4', 
            description: "Cinematic sparks flying, heavy blushing, and deep romantic character connections. It's written in the stars!", 
            glowClass: 'glow-love' 
        },
        'A': { 
            title: '✨ Affection', 
            video: 'resources/affection.mp4', 
            description: 'A beautiful, warm fondness exists here. You naturally bring comfort, radiant warmth, and genuine smiles into each other\'s orbits.', 
            glowClass: 'glow-affection' 
        },
        'M': { 
            title: '💍 Marriage', 
            video: 'resources/marriage.mp4', 
            description: 'The ultimate cosmic alliance! An enduring journey across the lifetime map that unifies your destinies and daily lives together forever.', 
            glowClass: 'glow-marriage' 
        },
        'E': { 
            title: '⚡ Enemy', 
            video: 'resources/enemy.mp4', 
            description: 'Fierce sparks fly when your energies meet. Keep alert—there\'s a paper-thin line separating total obsession from volatile, chaotic friction.', 
            glowClass: 'glow-enemy' 
        },
        'S': { 
            title: '🍿 Sibling', 
            video: 'resources/sibling.mp4', 
            description: 'A deeply protective connection characterized by chaotic banter, natural comfort, and absolute sibling-style loyalty. You can\'t get rid of them!', 
            glowClass: 'glow-sibling' 
        }
    };

    // 4. Submit Event Trigger Engine
    if(btnSubmit) {
        btnSubmit.addEventListener('click', () => {
            const name1 = yourNameInput.value.trim().toLowerCase().replace(/\s+/g, '');
            const name2 = theirNameInput.value.trim().toLowerCase().replace(/\s+/g, '');

            if (!name1 || !name2) {
                alert('Please fill out both name slots to read your constellations!');
                return;
            }

            // Striking out common match letters algorithmic loop
            let arr1 = name1.split('');
            let arr2 = name2.split('');

            arr1.forEach((letter, index) => {
                const matchIndex = arr2.indexOf(letter);
                if (matchIndex !== -1) {
                    arr1[index] = '';
                    arr2[matchIndex] = '';
                }
            });

            const remainingCount = (arr1.join('') + arr2.join('')).length;
            const flamesString = ['F', 'L', 'A', 'M', 'E', 'S'];
            let targetLetter = 'F';

            if (remainingCount > 0) {
                let indexToDrop = 0;
                let currentFlames = [...flamesString];
                while (currentFlames.length > 1) {
                    indexToDrop = (indexToDrop + remainingCount - 1) % currentFlames.length;
                    currentFlames.splice(indexToDrop, 1);
                }
                targetLetter = currentFlames;
            } else {
                targetLetter = 'S'; // Fallback default
            }

            const data = flamesMap[targetLetter];

            // Trigger structural updates on Background Tracking Pillars
            pillars.forEach(p => {
                if (p.getAttribute('data-letter') === targetLetter) {
                    p.classList.remove('dimmed');
                    p.classList.add('active-glow');
                } else {
                    p.classList.remove('active-glow');
                    p.classList.add('dimmed');
                }
            });

            // Update DOM Nodes using your new keys
            if(resultVideo) resultVideo.src = data.video;
            if(resultTitle) {
                resultTitle.textContent = data.title;
                resultTitle.className = data.glowClass; // Successfully hooks your new glowClass property
            }
            if(resultDescription) {
                resultDescription.textContent = data.description; // Successfully hooks your new description property
            }

            formState.classList.add('hidden');
            resultState.classList.remove('hidden');
        });
    }

    // 5. Reset Application Operations Hook
    if(btnReset) {
        btnReset.addEventListener('click', () => {
            yourNameInput.value = '';
            theirNameInput.value = '';
            
            pillars.forEach(p => {
                p.classList.remove('active-glow', 'dimmed');
            });

            resultState.classList.add('hidden');
            formState.classList.remove('hidden');
            if(resultVideo) resultVideo.src = '';
        });
    }
});