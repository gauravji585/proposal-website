// Romantic Proposal Website - Main Script
(function() {
    'use strict';

    // ============ Configuration ============
    const CONFIG = {
        senderName: 'Me',
        recipientName: 'You',
        memories: [
            {
                date: 'First Meeting',
                title: 'The Day We Met',
                description: 'That moment when our eyes met and everything changed. The world stopped spinning, and I knew you were special.',
                illustration: 'meeting'
            },
            {
                date: 'First Date',
                title: 'Our First Date',
                description: 'Nervous laughter, shared stories, and the realization that I never wanted this night to end. You smiled, and my heart found its home.',
                illustration: 'date'
            },
            {
                date: 'First Adventure',
                title: 'Our First Adventure',
                description: 'Getting lost together, finding hidden places, and discovering that anywhere is perfect when I\'m with you.',
                illustration: 'adventure'
            },
            {
                date: 'Quiet Moments',
                title: 'The Quiet Moments',
                description: 'Late night talks, comfortable silences, morning coffee, and the thousand little moments that built our forever.',
                illustration: 'quiet'
            }
        ],
        letterText: `My dearest You,

From the moment you walked into my life, everything became brighter. You brought colors I never knew existed, melodies I never knew I needed, and a love I never knew I was capable of giving.

Every day with you is a gift I cherish. Your laughter is my favorite sound, your hand in mine is my favorite place, and your heart is my favorite home.

I've written and rewritten this a thousand times, but words feel too small for what I feel. So I'll keep it simple:

I love you. Completely. Fiercely. Forever.

Will you make me the happiest person alive and marry me?`,
        proposalTitle: 'Will you marry me?',
        proposalMessage: 'I want to spend every sunrise, every adventure, every quiet moment, and every lifetime with you. You are my today, my tomorrow, and my forever.',
        celebrationTitle: 'She said YES! 💕',
        celebrationMessage: 'This is the beginning of our forever. Every moment led to this, and every moment after will be because of this. I love you more than words can say, more than stars in the sky, more than forever can hold.'
    };

    // ============ State ============
    const state = {
        currentScene: 1,
        musicPlaying: false,
        musicStarted: false,
        envelopeOpened: false,
        memoriesRevealed: 0,
        proposalAnimating: false
    };

    // ============ DOM Elements ============
    const elements = {};

    function cacheElements() {
        elements.floatingHearts = document.getElementById('floating-hearts');
        elements.particlesCanvas = document.getElementById('particles-canvas');
        elements.musicToggle = document.getElementById('music-toggle');
        elements.bgMusic = document.getElementById('bg-music');
        elements.scenes = {
            1: document.getElementById('scene-1'),
            2: document.getElementById('scene-2'),
            3: document.getElementById('scene-3'),
            4: document.getElementById('scene-4')
        };
        elements.envelope = document.getElementById('envelope');
        elements.tapHint = document.getElementById('tap-hint');
        elements.letterContent = document.getElementById('letter-content');
        elements.signatureName = document.getElementById('signature-name');
        elements.memoriesGrid = document.getElementById('memories-grid');
        elements.nextScene2 = document.getElementById('next-scene-2');
        elements.coupleSvg = document.getElementById('couple-svg');
        elements.proposalHeart = document.getElementById('proposal-heart');
        elements.ringBox = document.getElementById('ring-box');
        elements.proposalTitle = document.getElementById('proposal-title');
        elements.proposalMessage = document.getElementById('proposal-message');
        elements.yesBtn = document.getElementById('yes-btn');
        elements.noBtn = document.getElementById('no-btn');
        elements.celebrationSvg = document.getElementById('celebration-svg');
        elements.celebrationHearts = document.getElementById('celebration-hearts');
        elements.celebrationTitle = document.getElementById('celebration-title');
        elements.celebrationMessage = document.getElementById('celebration-message');
        elements.countdownTimer = document.getElementById('countdown-timer');
        elements.replayBtn = document.getElementById('replay-btn');
        elements.person1 = document.getElementById('person-1');
        elements.person2 = document.getElementById('person-2');
    }

    // ============ Music ============
    function initMusic() {
        const music = elements.bgMusic;
        const toggle = elements.musicToggle;

        // Create a romantic melody using Web Audio API as fallback
        if (!music.canPlayType('audio/mpeg')) {
            createWebAudioMusic();
        }

        toggle.addEventListener('click', toggleMusic);

        // Try to autoplay on first user interaction
        document.addEventListener('click', tryAutoplay, { once: true });
        document.addEventListener('keydown', tryAutoplay, { once: true });
    }

    function createWebAudioMusic() {
        // Create a simple romantic melody using Web Audio API
        window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        window.musicGain = window.audioContext.createGain();
        window.musicGain.connect(window.audioContext.destination);
        window.musicGain.gain.value = 0.3;

        const notes = [
            { freq: 261.63, duration: 1.5 }, // C4
            { freq: 329.63, duration: 1.5 }, // E4
            { freq: 392.00, duration: 3 },   // G4
            { freq: 329.63, duration: 1.5 }, // E4
            { freq: 261.63, duration: 1.5 }, // C4
            { freq: 349.23, duration: 1.5 }, // F4
            { freq: 392.00, duration: 1.5 }, // G4
            { freq: 440.00, duration: 3 },   // A4
            { freq: 392.00, duration: 1.5 }, // G4
            { freq: 349.23, duration: 1.5 }, // F4
            { freq: 329.63, duration: 3 },   // E4
            { freq: 261.63, duration: 3 }    // C4
        ];

        window.melodyNotes = notes;
        window.melodyIndex = 0;
        window.musicPlaying = false;
    }

    function playWebAudioNote(freq, duration) {
        if (!window.audioContext) return;
        const osc = window.audioContext.createOscillator();
        const gain = window.audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.value = 0;
        osc.connect(gain);
        gain.connect(window.musicGain);
        
        const now = window.audioContext.currentTime;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.15, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        
        osc.start(now);
        osc.stop(now + duration);
    }

    function playWebAudioMelody() {
        if (!window.musicPlaying || !window.audioContext) return;
        const note = window.melodyNotes[window.melodyIndex];
        playWebAudioNote(note.freq, note.duration);
        window.melodyIndex = (window.melodyIndex + 1) % window.melodyNotes.length;
        setTimeout(playWebAudioMelody, note.duration * 1000 * 0.9);
    }

    function toggleMusic() {
        const music = elements.bgMusic;
        const toggle = elements.musicToggle;

        if (state.musicPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    }

    function playMusic() {
        const music = elements.bgMusic;
        const toggle = elements.musicToggle;

        if (music.src && music.canPlayType('audio/mpeg')) {
            music.play().then(() => {
                state.musicPlaying = true;
                toggle.classList.add('playing');
            }).catch(() => {
                // Fallback to Web Audio
                playWebAudioFallback();
            });
        } else {
            playWebAudioFallback();
        }
    }

    function playWebAudioFallback() {
        if (!window.audioContext) createWebAudioMusic();
        if (window.audioContext.state === 'suspended') {
            window.audioContext.resume();
        }
        window.musicPlaying = true;
        state.musicPlaying = true;
        elements.musicToggle.classList.add('playing');
        if (!window.melodyInterval) {
            playWebAudioMelody();
        }
    }

    function pauseMusic() {
        const music = elements.bgMusic;
        const toggle = elements.musicToggle;

        music.pause();
        state.musicPlaying = false;
        toggle.classList.remove('playing');

        if (window.audioContext) {
            window.musicPlaying = false;
        }
    }

    function tryAutoplay() {
        if (!state.musicStarted) {
            state.musicStarted = true;
            // Don't autoplay - let user choose
        }
    }

    // ============ Floating Hearts ============
    function initFloatingHearts() {
        const container = elements.floatingHearts;
        const heartChars = ['♥', '♡', '❤', '💕', '💖', '💗', '💓', '💘'];
        
        function createHeart() {
            if (document.hidden) return;
            const heart = document.createElement('span');
            heart.className = 'floating-heart';
            heart.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (16 + Math.random() * 16) + 'px';
            heart.style.animationDuration = (6 + Math.random() * 6) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 12000);
        }

        // Initial burst
        for (let i = 0; i < 8; i++) {
            setTimeout(createHeart, i * 200);
        }

        // Continuous creation
        setInterval(createHeart, 800);
    }

    // ============ Particles ============
    function initParticles() {
        const canvas = elements.particlesCanvas;
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationId = null;
        let width = 0, height = 0;

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        function createParticle() {
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3 - 0.1,
                radius: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.4 + 0.1,
                color: Math.random() > 0.5 ? '#e85d75' : '#d4a574'
            };
        }

        function init() {
            resize();
            particles = Array.from({ length: 60 }, createParticle);
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                
                if (p.y < -10) p.y = height + 10;
                if (p.x < -10) p.x = width + 10;
                if (p.x > width + 10) p.x = -10;
                
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.opacity;
                ctx.fill();
            });
            
            ctx.globalAlpha = 1;
            animationId = requestAnimationFrame(animate);
        }

        window.addEventListener('resize', resize);
        init();
        animate();

        // Cleanup on page hide
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cancelAnimationFrame(animationId);
            } else if (!animationId) {
                animate();
            }
        });
    }

    // ============ Scene Management ============
    function showScene(sceneNum) {
        const currentScene = elements.scenes[state.currentScene];
        const nextScene = elements.scenes[sceneNum];

        if (currentScene) {
            currentScene.classList.remove('active');
        }

        state.currentScene = sceneNum;

        // Small delay for transition
        setTimeout(() => {
            nextScene.classList.add('active');
            onSceneEnter(sceneNum);
        }, 50);
    }

    function onSceneEnter(sceneNum) {
        switch (sceneNum) {
            case 1:
                startEnvelopeScene();
                break;
            case 2:
                startMemoryScene();
                break;
            case 3:
                startProposalScene();
                break;
            case 4:
                startCelebrationScene();
                break;
        }
    }

    // ============ Scene 1: Envelope ============
    function startEnvelopeScene() {
        elements.signatureName.textContent = CONFIG.senderName;
        
        elements.envelope.addEventListener('click', openEnvelope);
        elements.envelope.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openEnvelope();
            }
        });
    }

    function openEnvelope() {
        if (state.envelopeOpened) return;
        state.envelopeOpened = true;

        elements.envelope.classList.add('flap-open');
        elements.tapHint.style.opacity = '0';
        elements.tapHint.style.pointerEvents = 'none';

        // Type letter after envelope opens
        setTimeout(() => {
            typeLetter();
        }, 800);

        // Move to next scene after reading
        setTimeout(() => {
            showScene(2);
        }, 8000);
    }

    function typeLetter() {
        const text = CONFIG.letterText;
        const content = elements.letterContent;
        let index = 0;

        function type() {
            if (index < text.length) {
                content.textContent += text[index];
                index++;
                // Variable speed for natural feel
                const delay = text[index - 1] === '\n' ? 400 : 
                             text[index - 1] === '.' ? 200 : 
                             text[index - 1] === ',' ? 100 : 
                             Math.random() * 80 + 30;
                setTimeout(type, delay);
            }
        }

        type();
    }

    // ============ Scene 2: Memories ============
    function startMemoryScene() {
        renderMemories();
        animateMemoryCards();
        
        elements.nextScene2.addEventListener('click', () => showScene(3));
    }

    function renderMemories() {
        const grid = elements.memoriesGrid;
        grid.innerHTML = '';

        CONFIG.memories.forEach((memory, index) => {
            const card = document.createElement('article');
            card.className = 'memory-card';
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `Memory: ${memory.title}`);

            card.innerHTML = `
                <div class="memory-image">
                    ${getMemoryIllustration(memory.illustration)}
                </div>
                <div class="memory-content">
                    <span class="memory-date">${memory.date}</span>
                    <h3 class="memory-title">${memory.title}</h3>
                    <p class="memory-description">${memory.description}</p>
                </div>
            `;

            card.addEventListener('click', () => revealMemory(index, card));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    revealMemory(index, card);
                }
            });

            grid.appendChild(card);
        });
    }

    function getMemoryIllustration(type) {
        const illustrations = {
            meeting: `
                <svg viewBox="0 0 300 225" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="meeting-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#e85d75"/>
                            <stop offset="100%" stop-color="#d4a574"/>
                        </linearGradient>
                    </defs>
                    <rect width="300" height="225" fill="url(#meeting-bg)"/>
                    <circle cx="100" cy="130" r="50" fill="rgba(255,255,255,0.2)"/>
                    <circle cx="200" cy="130" r="50" fill="rgba(255,255,255,0.2)"/>
                    <path d="M100 130 L150 80 L200 130" stroke="rgba(255,255,255,0.5)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="150" cy="110" r="12" fill="rgba(255,255,255,0.8)"/>
                </svg>
            `,
            date: `
                <svg viewBox="0 0 300 225" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="date-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#d4a574"/>
                            <stop offset="100%" stop-color="#e85d75"/>
                        </linearGradient>
                    </defs>
                    <rect width="300" height="225" fill="url(#date-bg)"/>
                    <ellipse cx="150" cy="150" rx="80" ry="50" fill="rgba(255,255,255,0.15)"/>
                    <path d="M100 150 Q150 100 200 150" stroke="rgba(255,255,255,0.5)" stroke-width="3" fill="none" stroke-linecap="round"/>
                    <circle cx="150" cy="150" r="20" fill="rgba(255,255,255,0.3)"/>
                    <path d="M140 145 L150 155 L165 135" stroke="rgba(255,255,255,0.8)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `,
            adventure: `
                <svg viewBox="0 0 300 225" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="adv-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#5d4a42"/>
                            <stop offset="100%" stop-color="#2d1b15"/>
                        </linearGradient>
                    </defs>
                    <rect width="300" height="225" fill="url(#adv-bg)"/>
                    <path d="M30 200 L80 120 L150 200 Z" fill="rgba(255,255,255,0.1)"/>
                    <path d="M120 200 L180 100 L240 200 Z" fill="rgba(255,255,255,0.15)"/>
                    <path d="M200 200 L270 130 L300 200 Z" fill="rgba(255,255,255,0.1)"/>
                    <circle cx="150" cy="60" r="30" fill="#d4a574" opacity="0.9"/>
                    <circle cx="150" cy="60" r="15" fill="#e85d75" opacity="0.5"/>
                    <ellipse cx="100" cy="180" rx="15" ry="30" fill="rgba(255,255,255,0.2)"/>
                    <ellipse cx="200" cy="180" rx="15" ry="30" fill="rgba(255,255,255,0.2)"/>
                </svg>
            `,
            quiet: `
                <svg viewBox="0 0 300 225" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="quiet-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#f5d6c6"/>
                            <stop offset="100%" stop-color="#e8b4a0"/>
                        </linearGradient>
                    </defs>
                    <rect width="300" height="225" fill="url(#quiet-bg)"/>
                    <ellipse cx="150" cy="180" rx="70" ry="25" fill="rgba(255,255,255,0.5)"/>
                    <path d="M100 160 Q150 120 200 160" stroke="rgba(255,255,255,0.5)" stroke-width="4" fill="none" stroke-linecap="round"/>
                    <ellipse cx="150" cy="140" rx="35" ry="40" fill="rgba(255,255,255,0.3)"/>
                    <ellipse cx="135" cy="130" rx="8" ry="10" fill="#2d1b15"/>
                    <ellipse cx="165" cy="130" rx="8" ry="10" fill="#2d1b15"/>
                    <path d="M135 150 Q150 160 165 150" stroke="#2d1b15" stroke-width="2" fill="none" stroke-linecap="round"/>
                    <circle cx="150" cy="80" r="8" fill="#e85d75"/>
                    <circle cx="140" cy="75" r="4" fill="#d4a574"/>
                    <circle cx="160" cy="75" r="4" fill="#d4a574"/>
                </svg>
            `
        };
        return illustrations[type] || illustrations.meeting;
    }

    function animateMemoryCards() {
        const cards = document.querySelectorAll('.memory-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }

    function revealMemory(index, card) {
        // Add a little sparkle effect
        card.style.boxShadow = '0 12px 40px rgba(214, 51, 108, 0.3)';
        setTimeout(() => {
            card.style.boxShadow = '';
        }, 1000);
    }

    // ============ Scene 3: Proposal ============
    function startProposalScene() {
        elements.proposalTitle.textContent = CONFIG.proposalTitle;
        elements.proposalMessage.textContent = CONFIG.proposalMessage;

        // Start breathing animation
        elements.person1.classList.add('breathing');
        elements.person2.classList.add('breathing');

        // Animate proposal heart
        setTimeout(() => {
            elements.proposalHeart.classList.add('show');
        }, 500);

        // Show ring box
        setTimeout(() => {
            elements.ringBox.classList.add('show');
        }, 1200);

        // Button handlers
        elements.yesBtn.addEventListener('click', handleYes);
        elements.noBtn.addEventListener('click', handleNo);

        // Make "No" button playful
        let noClicks = 0;
        elements.noBtn.addEventListener('mouseover', () => {
            if (noClicks > 0) {
                moveNoButton();
            }
        });
    }

    function handleYes() {
        if (state.proposalAnimating) return;
        state.proposalAnimating = true;

        // Celebrate!
        createHeartBurst();
        
        setTimeout(() => {
            showScene(4);
        }, 1500);
    }

    function handleNo() {
        const messages = [
            'Are you sure? 🥺',
            'Please? 😢',
            'I\'ll be sad... 💔',
            'Just say yes! 🙏',
            'Okay, asking again... 💕'
        ];
        
        const noClicks = parseInt(elements.noBtn.dataset.clicks || '0') + 1;
        elements.noBtn.dataset.clicks = noClicks;
        
        if (noClicks < messages.length) {
            elements.noBtn.textContent = messages[noClicks];
        } else {
            elements.noBtn.textContent = 'Yes! 💕';
            elements.noBtn.classList.remove('btn-secondary');
            elements.noBtn.classList.add('btn-primary');
            elements.noBtn.onclick = handleYes;
        }

        // Shake the button
        elements.noBtn.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            elements.noBtn.style.animation = '';
        }, 500);
    }

    function moveNoButton() {
        const container = elements.proposalButtons || elements.noBtn.parentElement;
        const rect = container.getBoundingClientRect();
        const btnRect = elements.noBtn.getBoundingClientRect();
        
        const maxX = rect.width - btnRect.width - 20;
        const maxY = rect.height - btnRect.height - 20;
        
        const randomX = Math.max(10, Math.min(maxX - 10, Math.random() * maxX));
        const randomY = Math.max(10, Math.min(maxY - 10, Math.random() * maxY));
        
        elements.noBtn.style.position = 'absolute';
        elements.noBtn.style.left = randomX + 'px';
        elements.noBtn.style.top = randomY + 'px';
    }

    function createHeartBurst() {
        const container = document.querySelector('.illustration-container');
        const rect = container.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createBurstHeart(centerX, centerY);
            }, i * 30);
        }
    }

    function createBurstHeart(x, y) {
        const heart = document.createElement('span');
        heart.textContent = ['♥', '♡', '❤', '💕', '💖'][Math.floor(Math.random() * 5)];
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = (20 + Math.random() * 20) + 'px';
        heart.style.color = '#e85d75';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.transition = 'all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        document.body.appendChild(heart);
        
        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 200;
        
        requestAnimationFrame(() => {
            heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = '0';
        });
        
        setTimeout(() => heart.remove(), 1500);
    }

    // ============ Scene 4: Celebration ============
    function startCelebrationScene() {
        elements.celebrationTitle.textContent = CONFIG.celebrationTitle;
        elements.celebrationMessage.textContent = CONFIG.celebrationMessage;
        
        createCelebrationHearts();
        startCountdown();
        
        elements.replayBtn.addEventListener('click', replayJourney);
    }

    function createCelebrationHearts() {
        const container = elements.celebrationHearts;
        const heartPaths = [
            'M20 10 L22 8 Q25 5 22 2 Q20 -1 18 2 Q15 5 18 8 Z',
            'M20 10 L23 7 Q27 3 23 0 Q20 -3 17 0 Q13 3 17 7 Z',
            'M20 12 L24 9 Q28 5 24 2 Q21 -1 19 2 Q16 5 20 9 Z'
        ];

        for (let i = 0; i < 30; i++) {
            const heart = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            const size = 10 + Math.random() * 20;
            const x = 50 + Math.random() * 300;
            const y = 50 + Math.random() * 300;
            const delay = Math.random() * 2;
            const duration = 3 + Math.random() * 3;
            const path = heartPaths[Math.floor(Math.random() * heartPaths.length)];
            
            heart.setAttribute('d', path);
            heart.setAttribute('fill', 'url(#celebration-gradient)');
            heart.setAttribute('opacity', '0');
            heart.setAttribute('transform', `translate(${x}, ${y}) scale(${size/20})`);
            heart.style.animation = `floatHeart ${duration}s ease-in-out ${delay}s infinite`;
            container.appendChild(heart);
        }

        // Add keyframes dynamically
        if (!document.getElementById('celebration-keyframes')) {
            const style = document.createElement('style');
            style.id = 'celebration-keyframes';
            style.textContent = `
                @keyframes floatHeart {
                    0% { transform: translate(var(--x, 0), var(--y, 0)) scale(var(--s, 1)); opacity: 0; }
                    10% { opacity: 0.8; }
                    90% { opacity: 0.8; }
                    100% { transform: translate(var(--x, 0), calc(var(--y, 0) - 100px)) scale(var(--s, 1)); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    function startCountdown() {
        const startDate = new Date();
        
        function updateCountdown() {
            const now = new Date();
            const diff = now - startDate;
            
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            let text = '';
            if (days > 0) text += `${days}d `;
            if (hours > 0 || days > 0) text += `${hours}h `;
            text += `${minutes}m ${seconds}s together`;
            
            elements.countdownTimer.textContent = text;
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    function replayJourney() {
        // Reset state
        state.currentScene = 1;
        state.envelopeOpened = false;
        state.proposalAnimating = false;
        elements.envelope.classList.remove('flap-open');
        elements.tapHint.style.opacity = '1';
        elements.tapHint.style.pointerEvents = 'auto';
        elements.letterContent.textContent = '';
        elements.proposalHeart.classList.remove('show');
        elements.ringBox.classList.remove('show');
        elements.noBtn.textContent = 'No 💔';
        elements.noBtn.classList.remove('btn-primary');
        elements.noBtn.classList.add('btn-secondary');
        elements.noBtn.style.position = '';
        elements.noBtn.style.left = '';
        elements.noBtn.style.top = '';
        elements.noBtn.dataset.clicks = '0';
        elements.noBtn.onclick = handleNo;
        elements.person1.classList.remove('breathing');
        elements.person2.classList.remove('breathing');
        
        // Recreate celebration hearts
        elements.celebrationHearts.innerHTML = '';
        
        showScene(1);
    }

    // ============ Initialize ============
    function init() {
        cacheElements();
        initMusic();
        initFloatingHearts();
        initParticles();
        
        // Set initial scene
        elements.scenes[1].classList.add('active');
        onSceneEnter(1);

        // Prevent context menu on long press for mobile
        document.addEventListener('contextmenu', (e) => {
            if (e.target.closest('.memory-card, .btn, .envelope')) {
                e.preventDefault();
            }
        });
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();