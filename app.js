// Milestone data - Photo Gallery removed, 4th image fixed, navigation buttons positioned below text
const milestones = [
    {
        id: "first-met",
        title: "The Day We Met",
        date: "10th March 2024",
        description: "My first memory of you is from Quora, of all places. I saw this super interesting profile with a name like Piesofpieces (still not sure about that one, hehehehe!). Your poems were so good that I couldn't stop thinking about them. I kept seeing your stuff, and I knew I had to make my move. So I messaged you, pretending I just \"happened\" to see your posts all the time. Turns out, it was the best excuse I ever made, because it led me to you 😉",
        image: "https://media.discordapp.net/attachments/1280093329517838396/1419754862325010532/image.png?ex=68d2e940&is=68d197c0&hm=af91ef96641767e774bc7f4121af4d6462016bcca0635ff36ca794363999ce2f&=&format=webp&quality=lossless&width=807&height=460"
    },
    {
        id: "first-heartbreak", 
        title: "The Giyu Saga",
        date: "When you told you've a bf🥀",
        description: "I have to talk about the dark times. The memory that still makes me want to both cry and laugh. You remember when you hit me with the 'I have a boyfriend' news? I'd already been dealing with some low-level competition from Loki, but a whole boyfriend? Named Giyu? That was a serious final boss. My world shattered a little. I mean, here I was, thinking I was on a clear path to victory, and suddenly, there's a goalie in front of the net. I felt heartbroken, not just because I was devastated, but because I could see so clearly that Giyu wasn't treating you the way you deserved. He was like a placeholder, a temporary speed bump on the road to us. And that's when my competitive spirit, which is borderline unhinged, kicked in. I remembered my greatest life philosophy, the one that got me through all my toughest challenges: 'You can always score with a goalkeeper.' It's a stupid, ridiculous phrase, but it became my battle cry. It was me versus Lokenath, then me versus Giyu, and I wasn't backing down. I knew I could love you better, make you laugh harder, and treat you with the kind of crazy adoration you deserved. And look at us now! All that heartbreak and competition was worth it. Because I didn't just score, I won the whole championship. I won you. Happy Birthday, my love.",
        image: "https://media.discordapp.net/attachments/1280093329517838396/1419761141726576711/image.png?ex=68d2ef1a&is=68d19d9a&hm=32c76a808e58d71b63b95252133a3e1e357286ad80374dd0c5eb29f3ac5390a1&=&format=webp&quality=lossless&width=478&height=775"
    },
    {
        id: "first-kiss",
        title: "First Kiss", 
        date: "soon irl 🥀",
        description: "It's funny to think that we've never actually met in person. Not yet. But in a way, we've already had our first kiss—and our second, and our hundredth. Every day, when you send that simple \"mwah\" after a day, it's not just a cute message. It's a promise, a little piece of your affection sent straight to me across all those miles. Each one lands right here in my heart and feels more real than you can imagine. It's the closest thing to a kiss I've ever had, and it makes the distance between us feel a little bit smaller. These little digital kisses are building up so much anticipation for the day we finally close that gap and have our real first kiss. And I can't wait to see you mwah me in real life 😭.",
        image: "https://media.discordapp.net/attachments/1280093329517838396/1419764357763694744/image.png?ex=68d2f218&is=68d1a098&hm=79542a58fba2ca8e8ef502bbc5383d445f695853daf0856c20d4bd3bc45d9ebf&=&format=webp&quality=lossless&width=494&height=342"
    },
    {
        id: "official",
        title: "Becoming Official",
        date: "do we really need that 🥰", 
        description: "I'll never, ever forget the day you proposed to me. You were so brave and I was so… well, me. When you told me what you were feeling, I panicked. My brain went into overdrive and I told you to wait for a few months until I was \"ready.\" It was the most unromantic response in the history of romance, and I know I'll never live that down. But in my defense, I was already so incredibly yours. I was just so impatient to make it my idea, to be the one to shout it from the rooftops. I tried to be patient for a few weeks, but honestly, I couldn't handle it. Every day felt like a month. I was so excited to tell the entire world that you were mine that I couldn't even bother with a grand gesture. I just \"declared\" our relationship in the most unceremonious, unromantic way possible. It wasn't a planned speech or a fancy proposal. It was just a chaotic, impatient declaration because I couldn't wait another second. Our story isn't a fairytale. It's full of chaos, laughter, and so much impatience. But it's perfectly us. And I've spent every day since trying to make up for my terrible timing by proposing to you a million times over. Mwahsssss to the birthday girlllll",
        image: "https://media.discordapp.net/attachments/1280093329517838396/1419768198693130262/IMG_20250923_010139_413.jpg?ex=68d39e6c&is=68d24cec&hm=7bf49cdf3d4f0172e5583c53f1b433a4a1361a01b5db95c89fa42503a505a4a7&=&format=webp&width=448&height=797",
        rotateHorizontal: true
    },
    {
        id: "love-game",
        title: "💕 I Love You More Game 💕",
        date: "Right Now!",
        description: "Let's settle this once and for all... who loves who more? 😉",
        image: null,
        isGame: true
    },
    {
        id: "birthdays",
        title: "My Birthdays with You",
        date: "18th September",
        description: "I've had a lot of birthdays in my life, but I can honestly say I had never felt so truly special until you came along. Before you, birthdays were just... days. They were fine, but they never felt like this. The last two birthdays you've given me have completely changed what the day means to me. I remember waking up and seeing everything you had planned, and it just completely blew me away. You didn't just get me a gift; you built entire worlds for me. The Discord servers, the custom edits, the curated songs you picked for me—it was more than just a gesture. It was you pouring your time, your creativity, and all of your love into making me feel like the most loved and blessed guy on the planet. I could feel your efforts and intentions in every single detail, and it made my heart feel so full. You made me feel seen and celebrated in a way I never even knew was possible. I'll never forget these past two birthdays, because they're a perfect example of why you're so incredible. And, just so you know, that rose you gave me? I treated that thing like a priceless relic. I kept it alive for three whole days! I was checking on it every few hours, and when it finally held on, I felt like a champion. Lesgooooooooo. Not to mention that this is nothing infront of what you have done for me on my birthdays. Just a small gesture for my pookie couch potato.",
        image: "https://media.discordapp.net/attachments/1332460335017230336/1332464995166064852/SPOILER_IMG-20230123-WA0022.png?ex=68d26afa&is=68d1197a&hm=aada1727f2ac6b53476110cfad0d04ffcad604e3edf3a6fe9eeaa186ad31a449&=&format=webp&quality=lossless&width=629&height=629"
    },
    {
        id: "official",
        title: "Becoming Official",
        date: "do we really need that 🥰", 
        description: "I'll never, ever forget the day you proposed to me. You were so brave and I was so… well, me. When you told me what you were feeling, I panicked. My brain went into overdrive and I told you to wait for a few months until I was \"ready.\" It was the most unromantic response in the history of romance, and I know I'll never live that down. But in my defense, I was already so incredibly yours. I was just so impatient to make it my idea, to be the one to shout it from the rooftops. I tried to be patient for a few weeks, but honestly, I couldn't handle it. Every day felt like a month. I was so excited to tell the entire world that you were mine that I couldn't even bother with a grand gesture. I just \"declared\" our relationship in the most unceremonious, unromantic way possible. It wasn't a planned speech or a fancy proposal. It was just a chaotic, impatient declaration because I couldn't wait another second. Our story isn't a fairytale. It's full of chaos, laughter, and so much impatience. But it's perfectly us. And I've spent every day since trying to make up for my terrible timing by proposing to you a million times over. Mwahsssss to the birthday girlllll",
        image: "https://media.discordapp.net/attachments/1280093329517838396/1419768198693130262/IMG_20250923_010139_413.jpg?ex=68d39e6c&is=68d24cec&hm=7bf49cdf3d4f0172e5583c53f1b433a4a1361a01b5db95c89fa42503a505a4a7&=&format=webp&width=448&height=797",
        rotateHorizontal: true
    },
    {
        id: "birthdays",
        title: "My Birthdays with You",
        date: "18th September",
        description: "I've had a lot of birthdays in my life, but I can honestly say I had never felt so truly special until you came along. Before you, birthdays were just... days. They were fine, but they never felt like this. The last two birthdays you've given me have completely changed what the day means to me. I remember waking up and seeing everything you had planned, and it just completely blew me away. You didn't just get me a gift; you built entire worlds for me. The Discord servers, the custom edits, the curated songs you picked for me—it was more than just a gesture. It was you pouring your time, your creativity, and all of your love into making me feel like the most loved and blessed guy on the planet. I could feel your efforts and intentions in every single detail, and it made my heart feel so full. You made me feel seen and celebrated in a way I never even knew was possible. I'll never forget these past two birthdays, because they're a perfect example of why you're so incredible. And, just so you know, that rose you gave me? I treated that thing like a priceless relic. I kept it alive for three whole days! I was checking on it every few hours, and when it finally held on, I felt like a champion. Lesgooooooooo. Not to mention that this is nothing infront of what you have done for me on my birthdays. Just a small gesture for my pookie couch potato.",
        image: "https://media.discordapp.net/attachments/1332460335017230336/1332464995166064852/SPOILER_IMG-20230123-WA0022.png?ex=68d26afa&is=68d1197a&hm=aada1727f2ac6b53476110cfad0d04ffcad604e3edf3a6fe9eeaa186ad31a449&=&format=webp&quality=lossless&width=629&height=629"
    },
    {
        id: "love-game",
        title: "\uD83D\uDC95 I Love You More Game \uD83D\uDC95",
        date: "Right Now!",
        description: "Let's settle this once and for all... who loves who more? \uD83D\uDE09",
        image: null,
        isGame: true
    },
    // Add active class to new page
    const newPageElement = document.getElementById(pageId);
    if (newPageElement) {
        newPageElement.classList.add('active');
        currentPage = pageId;
        console.log('Successfully switched to:', pageId);
    } else {
        console.error('Page not found:', pageId);
    }
}

// Page Navigation Functions
function navigateToLanding() {
    console.log('Navigating to landing page');
    switchPage('landing-page');
}

function navigateToTimeline() {
    console.log('Navigating to timeline page');
    switchPage('timeline-page');
}

function navigateToMilestone(milestoneId) {
    const milestoneIndex = milestones.findIndex(m => m.id === milestoneId);
    if (milestoneIndex !== -1) {
        currentMilestoneIndex = milestoneIndex;
        
        // Special handling for birthday milestone
        if (milestoneId === 'birthday') {
            switchPage('birthday-page');
        } else if (milestoneId === 'love-game') {
            switchPage('love-game-page');
        } else {
            loadMilestoneDetail(milestoneIndex);
            switchPage('milestone-detail-page');
        }
    }
}

function navigateNext() {
    if (currentMilestoneIndex < milestones.length - 1) {
        // Custom next logic for official and birthdays
        const currentMilestone = milestones[currentMilestoneIndex];
        if (currentMilestone.id === 'official') {
            // Go to birthdays
            const birthdaysIndex = milestones.findIndex(m => m.id === 'birthdays');
            if (birthdaysIndex !== -1) {
                currentMilestoneIndex = birthdaysIndex;
                loadMilestoneDetail(currentMilestoneIndex);
                switchPage('milestone-detail-page');
                return;
            }
        } else if (currentMilestone.id === 'birthdays') {
            // Go to love-game
            const gameIndex = milestones.findIndex(m => m.id === 'love-game');
            if (gameIndex !== -1) {
                currentMilestoneIndex = gameIndex;
                switchPage('love-game-page');
                return;
            }
        }
        // Default next
        currentMilestoneIndex++;
        const nextMilestone = milestones[currentMilestoneIndex];
        if (nextMilestone.id === 'birthday') {
            switchPage('birthday-page');
        } else if (nextMilestone.id === 'love-game') {
            switchPage('love-game-page');
        } else {
            loadMilestoneDetail(currentMilestoneIndex);
            switchPage('milestone-detail-page');
        }
    }
}

function navigatePrevious() {
    if (currentMilestoneIndex > 0) {
        currentMilestoneIndex--;
        const prevMilestone = milestones[currentMilestoneIndex];
        
        // Handle special pages
        if (prevMilestone.id === 'love-game') {
            switchPage('love-game-page');
        } else {
            loadMilestoneDetail(currentMilestoneIndex);
            switchPage('milestone-detail-page');
        }
    }
}

// Load milestone detail content
function loadMilestoneDetail(index) {
    const milestone = milestones[index];
    if (!milestone) return;
    
    // Update content
    const titleElement = document.getElementById('milestone-title');
    const dateElement = document.getElementById('milestone-date');
    const descriptionElement = document.getElementById('milestone-description');
    const photoInstructionElement = document.getElementById('photo-instruction');
    const milestoneImageElement = document.getElementById('milestone-image');
    
    if (titleElement) titleElement.textContent = milestone.title;
    if (dateElement) dateElement.textContent = milestone.date;
    if (descriptionElement) descriptionElement.textContent = milestone.description;
    
    // Handle image display
    if (milestone.image && milestoneImageElement && photoInstructionElement) {
        milestoneImageElement.src = milestone.image;
        milestoneImageElement.style.display = 'block';
        photoInstructionElement.style.display = 'none';
        // Rotate image for 'Becoming Official' milestone
        if (milestone.rotateHorizontal) {
            milestoneImageElement.style.transform = 'rotate(90deg)';
            milestoneImageElement.style.width = '100%';
            milestoneImageElement.style.height = 'auto';
        } else {
            milestoneImageElement.style.transform = '';
            milestoneImageElement.style.width = '100%';
            milestoneImageElement.style.height = '100%';
        }
        // Add click event to enlarge image
        milestoneImageElement.onclick = function() {
            enlargeImage(milestoneImageElement);
        };
    } else if (photoInstructionElement && milestoneImageElement) {
        milestoneImageElement.style.display = 'none';
        photoInstructionElement.style.display = 'flex';
        photoInstructionElement.textContent = `Add your photo from "${milestone.title.toLowerCase()}" here`;
    }
    
    // Update navigation buttons
    updateNavigationButtons(index);
}

function updateNavigationButtons(index) {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (!prevBtn || !nextBtn) return;
    
    // Handle previous button
    if (index > 0) {
        prevBtn.style.display = 'inline-block';
        prevBtn.style.visibility = 'visible';
    } else {
        prevBtn.style.display = 'none';
        prevBtn.style.visibility = 'hidden';
    }
    
    // Handle next button
    if (index < milestones.length - 1) {
        nextBtn.style.display = 'inline-block';
        nextBtn.style.visibility = 'visible';
        
        const nextMilestone = milestones[index + 1];
        if (nextMilestone.id === 'birthday') {
            nextBtn.textContent = 'Birthday Surprise! →';
        } else if (nextMilestone.id === 'love-game') {
            nextBtn.textContent = 'Play Game →';
        } else {
            nextBtn.textContent = 'Next Memory →';
        }
    } else {
        nextBtn.style.display = 'none';
        nextBtn.style.visibility = 'hidden';
    }
}

// Love Game Functions
function gameChoice(choice) {
    const gameButtons = document.querySelector('.game-buttons');
    const gameResult = document.getElementById('game-result');
    const resultTitle = document.getElementById('result-title');
    const resultMessage = document.getElementById('result-message');

    if (!gameButtons || !gameResult || !resultTitle || !resultMessage) return;

    // Use a static variable for the counter
    // Counter and timer setup
    if (typeof window.loveCount === 'undefined') window.loveCount = 0;
    if (typeof window.loveTimer === 'undefined') {
        window.loveTimer = 0;
        if (!window.loveTimerInterval) {
            window.loveTimerInterval = setInterval(() => {
                window.loveTimer++;
                const timerEl = document.getElementById('love-timer');
                if (timerEl) timerEl.textContent = `Time: ${window.loveTimer}s`;
            }, 1000);
        }
    }

    // Teasing messages
    const teaseMessages = [
        "Nope, I love you more! 😜",
        "Try again, but I still win! 💖",
        "You can't beat me! I love you more! 😘",
        "Haha, nice try! My love > yours! 😂",
        "Impossible! I love you the most! 💕",
        "Keep clicking, but I'm still winning! 😏"
    ];

    if (choice === 'me') {
        if (!window._loveCountClicked) {
            window.loveCount++;
            window._loveCountClicked = true;
        }
        const tease = teaseMessages[Math.floor(Math.random() * teaseMessages.length)];
        resultTitle.textContent = `I Love You More! Count: ${window.loveCount}`;
        resultMessage.innerHTML = `<span id='love-timer'>Time: ${window.loveTimer}s</span><br>${tease}`;
        gameButtons.style.display = 'none';
        gameResult.style.display = 'block';
        createHeartParticles(window.innerWidth / 2, window.innerHeight / 2);
        // Add event listener for Play Again button only
        const interval = setInterval(() => {
            const playAgainBtn = document.getElementById('play-again-btn');
            if (playAgainBtn) {
                playAgainBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    clearInterval(interval);
                    window._loveCountClicked = false;
                    playAgain();
                });
                clearInterval(interval);
            }
        }, 100);
    } else if (choice === 'you') {
        resultTitle.textContent = "I know I love you more, smh 😂";
        resultMessage.innerHTML = `<span id='love-timer'>Time: ${window.loveTimer}s</span><br>Nice try, but we both know I love you more! You're stuck with my endless, overwhelming, completely over-the-top love! 💕<br><button class='btn btn-secondary' id='next-memory-btn'>Next Memory →</button>`;
        gameButtons.style.display = 'none';
        gameResult.style.display = 'block';
        createHeartParticles(window.innerWidth / 2, window.innerHeight / 2);
        // Add event listener for Play Again and Next Memory buttons
        const interval = setInterval(() => {
            const playAgainBtn = document.getElementById('play-again-btn');
            if (playAgainBtn) {
                playAgainBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    clearInterval(interval);
                    playAgain();
                });
            }
            const nextMemoryBtn = document.getElementById('next-memory-btn');
            if (nextMemoryBtn) {
                nextMemoryBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    clearInterval(interval);
                    // Redirect to the second last milestone
                    const secondLastMilestone = milestones[milestones.length - 2];
                    if (secondLastMilestone && secondLastMilestone.id) {
                        navigateToMilestone(secondLastMilestone.id);
                    }
                    setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 300);
                });
            }
            if (playAgainBtn && nextMemoryBtn) clearInterval(interval);
        }, 100);
    }
}

function playAgain() {
    const gameButtons = document.querySelector('.game-buttons');
    const gameResult = document.getElementById('game-result');
    
    if (!gameButtons || !gameResult) return;
    
    gameResult.style.display = 'none';
    gameButtons.style.display = 'flex';
}

// Image enlargement function
function enlargeImage(img) {
    const modal = document.getElementById('image-modal');
    const enlargedImg = document.getElementById('enlarged-image');
    
    if (modal && enlargedImg) {
        enlargedImg.src = img.src;
        // If the current milestone is 'official', add horizontal class
        const milestoneTitle = document.getElementById('milestone-title');
        if (milestoneTitle && milestoneTitle.textContent === 'Becoming Official') {
            enlargedImg.classList.add('horizontal');
        } else {
            enlargedImg.classList.remove('horizontal');
        }
        modal.classList.remove('hidden');
        // Ensure close button works
        const closeBtn = document.getElementById('close-modal-btn');
        if (closeBtn) {
            closeBtn.onclick = closeImageModal;
        }
    }
}

function closeImageModal() {
    const modal = document.getElementById('image-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Setup milestone click handlers
function setupMilestoneClickHandlers() {
    const milestoneElements = document.querySelectorAll('.milestone');
    milestoneElements.forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const milestoneId = this.dataset.milestone;
            console.log('Clicked milestone:', milestoneId);
            
            if (milestoneId) {
                navigateToMilestone(milestoneId);
                createHeartParticles(e.clientX, e.clientY);
            }
        });
        
        // Add hover effects
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Setup additional animations
function setupAnimations() {
    // Animate elements when they come into view (no page switching, no navigation)
    const milestoneElements = document.querySelectorAll('.milestone');
    milestoneElements.forEach(el => {
        el.style.opacity = '1';
        el.style.animation = 'fadeInUp 0.8s ease-out';
    });
    // Remove any scroll/wheel event listeners that could trigger navigation
    window.onscroll = null;
    document.onscroll = null;
    window.onwheel = null;
    document.onwheel = null;
    // Defensive: block page switching on scroll/wheel
    window.addEventListener('scroll', function(e) {
        e.stopImmediatePropagation();
    }, true);
    window.addEventListener('wheel', function(e) {
        e.stopImmediatePropagation();
    }, true);
    // Add sparkle effect to special elements
    addSparkleEffect();
    // Animate balloons and petals continuously
    animateFloatingElements();
}

// Add sparkle effects to special elements
function addSparkleEffect() {
    const specialElements = document.querySelectorAll('.milestone-special, .birthday-title, .landing-title, .game-title');
    
    specialElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            createSparkles(this);
        });
    });
}

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const sparkleCount = 5;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
        sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.background = '#f8b500';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.animation = 'sparkle 1s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle && sparkle.parentNode) {
                sparkle.remove();
            }
        }, 1000);
    }
}

// Animate floating elements
function animateFloatingElements() {
    // Restart balloon animation when they complete cycle
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach((balloon, index) => {
        balloon.addEventListener('animationiteration', function() {
            // Randomize position slightly for variety
            const randomLeft = 5 + Math.random() * 85;
            this.style.left = randomLeft + '%';
        });
    });
    
    // Restart petal animation with variations
    const petals = document.querySelectorAll('.petal');
    petals.forEach((petal, index) => {
        petal.addEventListener('animationiteration', function() {
            // Randomize size and position for variety
            const randomSize = 8 + Math.random() * 6;
            this.style.width = randomSize + 'px';
            this.style.height = randomSize + 'px';
            
            const randomLeft = Math.random() * 100;
            this.style.left = randomLeft + '%';
        });
    });
}

// Initialize pages
function initializePages() {
    console.log('Initializing pages...');
    // Ensure only landing page is visible initially
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        if (page.id === 'landing-page') {
            page.classList.add('active');
            console.log('Landing page set as active');
        } else {
            page.classList.remove('active');
        }
    });
}

// Optional music functionality
function toggleMusic() {
    const music = document.getElementById('background-music');
    const musicIcon = document.getElementById('music-icon');
    
    if (music && musicIcon) {
        if (music.paused) {
            music.play();
            musicIcon.textContent = '🎵';
        } else {
            music.pause();
            musicIcon.textContent = '🔇';
        }
    }
}

// Touch and keyboard navigation
// Removed keyboard navigation to prevent auto page switching

// Touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
});

function handleGesture() {
    const swipeThreshold = 50;
    
    if (currentPage === 'milestone-detail-page') {
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left - next
            navigateNext();
        }
        
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right - previous
            navigatePrevious();
        }
    }
}

// Performance optimization
function optimizeAnimations() {
    // Reduce animations on slower devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
        const balloons = document.querySelectorAll('.balloon');
        const petals = document.querySelectorAll('.petal');
        
        balloons.forEach(balloon => {
            balloon.style.animationDuration = '12s';
        });
        
        petals.forEach(petal => {
            petal.style.animationDuration = '15s';
        });
    }
    
    // Pause animations when page is not visible
    document.addEventListener('visibilitychange', function() {
        const animatedElements = document.querySelectorAll('.balloon, .petal, .confetti');
        
        if (document.hidden) {
            animatedElements.forEach(el => {
                el.style.animationPlayState = 'paused';
            });
        } else {
            animatedElements.forEach(el => {
                el.style.animationPlayState = 'running';
            });
        }
    });
}

// Add some interactive magic touches
function addMagicTouches() {
    // Click effects on buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple && ripple.parentNode) {
                    ripple.remove();
                }
            }, 600);
        });
    });
}

function createHeartParticles(x, y) {
    const hearts = ['💖', '💕', '💗', '💝'];
    
    for (let i = 0; i < 6; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.animation = `heartFloat 2s ease-out forwards`;
        heart.style.animationDelay = (i * 100) + 'ms';
        
        const angle = (i * 60) * Math.PI / 180;
        const distance = 100;
        heart.style.setProperty('--end-x', Math.cos(angle) * distance + 'px');
        heart.style.setProperty('--end-y', Math.sin(angle) * distance + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (heart && heart.parentNode) {
                heart.remove();
            }
        }, 2000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add event listener for image modal close button
    const closeModalBtn = document.getElementById('close-modal-btn');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeImageModal();
        });
    }
    // Use event delegation for game buttons
    document.body.addEventListener('click', function(e) {
        if (e.target && e.target.id === 'you-love-more') {
            e.preventDefault();
            gameChoice('you');
        }
        if (e.target && e.target.id === 'i-love-more') {
            e.preventDefault();
            gameChoice('me');
        }
        if (e.target && e.target.id === 'play-again-btn') {
            e.preventDefault();
            playAgain();
        }
        if (e.target && e.target.id === 'game-back-to-timeline') {
            e.preventDefault();
            navigateToTimeline();
        }
    });
    // Custom event delegation for game buttons
    document.body.addEventListener('click', function(e) {
        if (e.target && e.target.id === 'you-love-more') {
            e.preventDefault();
            gameChoice('you');
        }
        if (e.target && e.target.id === 'i-love-more') {
            e.preventDefault();
            if (typeof window.loveCount === 'undefined') window.loveCount = 0;
            window.loveCount++;
            const counterEl = document.getElementById('love-counter');
            if (counterEl) counterEl.textContent = window.loveCount;
            const teaseMessages = [
                "Nope, I love you more! 😜",
                "Try again, but I still win! 💖",
                "You can't beat me! I love you more! 😘",
                "Haha, nice try! My love > yours! 😂",
                "Impossible! I love you the most! 💕",
                "Keep clicking, but I'm still winning! 😏"
            ];
            const tease = teaseMessages[Math.floor(Math.random() * teaseMessages.length)];
            const teaseEl = document.getElementById('love-tease');
            if (teaseEl) teaseEl.textContent = tease;
            createHeartParticles(window.innerWidth / 2, window.innerHeight / 2);
        }
        if (e.target && e.target.id === 'play-again-btn') {
            e.preventDefault();
            playAgain();
        }
        if (e.target && e.target.id === 'game-back-to-timeline') {
            e.preventDefault();
            navigateToTimeline();
        }
        if (e.target && e.target.id === 'next-memory-btn') {
            e.preventDefault();
            navigateNext();
        }
    });
    const playAgainBtn = document.getElementById('play-again-btn');
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', function(e) {
            e.preventDefault();
            playAgain();
        });
    }
    // Use event delegation for Back to Timeline button
    document.body.addEventListener('click', function(e) {
        const target = e.target;
        if (target && target.id === 'back-to-timeline-btn') {
            e.preventDefault();
            console.log('Back to Timeline button clicked');
            navigateToTimeline();
        }
    });

    // Add event listener for Relive Our Memories button (correct ID)
    const reliveBtn = document.getElementById('birthday-relive-memories');
    if (reliveBtn) {
        reliveBtn.addEventListener('click', function(e) {
            e.preventDefault();
            navigateToTimeline();
        });
    }

    // Add event listener for Start Over button (correct ID)
    const startOverBtn = document.getElementById('birthday-start-over');
    if (startOverBtn) {
        startOverBtn.addEventListener('click', function(e) {
            e.preventDefault();
            navigateToLanding();
        });
    }
    console.log('DOM Content Loaded - Starting initialization');
    initializePages();
    setupMilestoneClickHandlers();
    setupAnimations();
    addMagicTouches();
    optimizeAnimations();

    // Add event listeners for next/prev memory buttons
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            navigateNext();
        });
    }
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            navigatePrevious();
        });
    }

    // Make sure all functions are available globally
    window.navigateToLanding = navigateToLanding;
    window.navigateToTimeline = navigateToTimeline;
    window.navigateNext = navigateNext;
    window.navigatePrevious = navigatePrevious;
    window.toggleMusic = toggleMusic;
    window.gameChoice = gameChoice;
    window.playAgain = playAgain;
    window.enlargeImage = enlargeImage;
    window.closeImageModal = closeImageModal;

    console.log('Application initialized successfully');
});

// Console message for customization instructions
console.log(`
🌹 Our Love Story Timeline - Birthday Edition 🌹

Features:
✅ Photo Gallery Removed
✅ Navigation buttons positioned below text content  
✅ Fixed "My Birthdays with You" image
✅ Updated birthday message with "yours cutupie"
✅ Interactive "I Love You More" game
✅ Image enlargement on click/tap
✅ Mobile-optimized with touch gestures
✅ Keyboard navigation support

Navigation:
- Click timeline milestones to view details
- Use Previous/Next buttons or arrow keys
- Press Escape to return to timeline
- Swipe left/right on mobile
- Click images to enlarge them

Happy Birthday! 💕
`);