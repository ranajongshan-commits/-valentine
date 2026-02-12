// Act 1 Functionality

// Global function: Play cute duck quack sound
function playDuckSound() {
    console.log('🦆 Duck quack triggered!');
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create multiple quacks in sequence
        const quack = (startTime, freq) => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            
            osc.connect(gain);
            gain.connect(audioContext.destination);
            
            // Lower frequency for a more authentic quack
            osc.frequency.setValueAtTime(freq, audioContext.currentTime + startTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.7, audioContext.currentTime + startTime + 0.15);
            
            gain.gain.setValueAtTime(0.4, audioContext.currentTime + startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + startTime + 0.2);
            
            osc.start(audioContext.currentTime + startTime);
            osc.stop(audioContext.currentTime + startTime + 0.2);
        };
        
        // Create two quacks
        quack(0, 150);      // First quack - lower pitch
        quack(0.25, 120);   // Second quack - even lower
        
        console.log('🦆 Quack quack! 🦆');
    } catch (e) {
        console.error('🦆 Duck sound error:', e);
    }
}

// Global function: Animate duck entering from bottom
function animateDuck() {
    console.log('🦆 Duck animation triggered!');
    
    // Play quack sound
    playDuckSound();
    
    // Create duck element
    const duck = document.createElement('div');
    duck.className = 'floating-duck';
    duck.textContent = '🦆';
    document.body.appendChild(duck);
    
    // Position it at bottom center
    duck.style.left = '50%';
    duck.style.bottom = '-100px';
    
    // Animate it to the middle
    setTimeout(() => {
        duck.classList.add('duck-active');
    }, 50);
    
    // Remove duck after animation
    setTimeout(() => {
        document.body.removeChild(duck);
    }, 2500);
}

// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Valentine website loaded! 💝');
    // Ensure Act 1 is visible on load (helps during development)
    try {
        setActiveAct('act1');
    } catch (e) {
        console.warn('setActiveAct not available yet', e);

    }
    // Debug: list acts and their classes
    console.log('Acts:', Array.from(document.querySelectorAll('.act')).map(a => ({id: a.id, class: a.className})) );
    
    // DOM Elements
    const yesButton = document.getElementById('yes-button');
    const musicToggle = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    const personalMessage = document.getElementById('personalMessage');
    const distanceElement = document.getElementById('distance');
    
    console.log('NO button found:', !!document.getElementById('no-button'));
    
    // 1. YES BUTTON CLICK - The most important interaction!
    yesButton.addEventListener('click', function() {
        // Play a happy sound
        playClickSound();
        
        // Disable button to prevent multiple clicks
        yesButton.disabled = true;
        
        // Show personal message if not already shown
        if (!personalMessage.classList.contains('show')) {
            personalMessage.classList.add('show');
        }
        
        // Trigger heart overload transition
        triggerHeartOverload(() => {
            // Transition to Act 2 when hearts clear
            showAct2();
            
            // Reset button (optional, since we're leaving Act 1)
            yesButton.innerHTML = '<span class="button-text">YES, WITH ALL OF MY HEART</span><span class="button-icon"><i class="fas fa-heart"></i></span>';
            yesButton.disabled = false;
        });
    });
    
    // 1.5 NO BUTTON CLICK - Animates a cute duck and plays quack sound
    const noButton = document.getElementById('no-button');
    if (noButton) {
        noButton.addEventListener('click', function() {
            animateDuck();
        });
    }
    
    // 2. Music toggle functionality
    let musicPlaying = false;
    
    if (musicToggle) {
        musicToggle.addEventListener('click', function() {
        if (musicPlaying) {
            bgMusic.pause();
            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
            musicToggle.title = "Play background music";
        } else {
            // Note: Most browsers require user interaction before playing audio
            bgMusic.play().then(() => {
                musicToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
                musicToggle.title = "P  ause background music";
                musicPlaying = true;
            }).catch(error => {
                console.log("Audio play failed:", error);
                alert("Click the button again to enable music!");
            });
        }
        musicPlaying = !musicPlaying;
        });
    }
    
    // 3. Hover effect on YES button - reveals personal message
    yesButton.addEventListener('mouseenter', function() {
        personalMessage.classList.add('show');
        
        // Animate the distance counter
        animateDistanceCounter();
    });
    
    // 4. Animate the distance counter
    function animateDistanceCounter() {
        let distance = 8000;
        const targetDistance = 0;
        const duration = 2000; // 2 seconds
        const steps = 50;
        const stepDistance = (distance - targetDistance) / steps;
        const stepTime = duration / steps;
        
        let currentStep = 0;
        const counterInterval = setInterval(() => {
            distance -= stepDistance;
            if (distance <= targetDistance) {
                distance = targetDistance;
                clearInterval(counterInterval);
            }
            
            distanceElement.textContent = Math.floor(distance).toLocaleString();
            currentStep++;
        }, stepTime);
    }
    
    // 5. Create heart burst animation
    function createHeartBurst() {
        const buttonRect = yesButton.getBoundingClientRect();
        const centerX = buttonRect.left + buttonRect.width / 2;
        const centerY = buttonRect.top + buttonRect.height / 2;
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createFlyingHeart(centerX, centerY);
            }, i * 50);
        }
    }
    
    // 6. Create individual flying heart
    function createFlyingHeart(startX, startY) {
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.position = 'fixed';
        heart.style.left = startX + 'px';
        heart.style.top = startY + 'px';
        heart.style.color = '#ff4d8d';
        heart.style.fontSize = '20px';
        heart.style.zIndex = '1000';
        heart.style.pointerEvents = 'none';
        heart.style.opacity = '1';
        
        document.body.appendChild(heart);
        
        // Random direction and animation
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 3;
        const distance = 100 + Math.random() * 150;
        
        let currentX = 0;
        let currentY = 0;
        let progress = 0;
        
        const animateHeart = () => {
            progress += 0.02;
            
            if (progress >= 1) {
                document.body.removeChild(heart);
                return;
            }
            
            // Parabolic trajectory
            currentX = Math.cos(angle) * speed * progress * distance;
            currentY = Math.sin(angle) * speed * progress * distance - 50 * progress * progress;
            
            heart.style.transform = `translate(${currentX}px, ${currentY}px) scale(${1 - progress})`;
            heart.style.opacity = (1 - progress).toString();
            
            requestAnimationFrame(animateHeart);
        };
        
        animateHeart();
    }
    
    // 7. Play click sound
    function playClickSound() {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.exponentialRampToValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }
    
    // 7.5 Heart Overload Transition - covers screen with hearts then reveals next act
    function triggerHeartOverload(callback) {
        // Create overlay container for hearts
        const overlay = document.createElement('div');
        overlay.className = 'heart-overload-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 9999;
            pointer-events: none;
            overflow: hidden;
            background: transparent;
        `;
        document.body.appendChild(overlay);
        
        const heartEmojis = ['❤️', '💖', '💗', '💕', '💓', '💘', '💝', '💞', '💟', '♥️'];
        const hearts = [];
        
        // Create a grid of HUGE hearts to cover entire screen
        const gridCols = 6;
        const gridRows = 8;
        const totalHearts = gridCols * gridRows;
        
        // Create hearts in a grid pattern to ensure full coverage
        for (let row = 0; row < gridRows; row++) {
            for (let col = 0; col < gridCols; col++) {
                const index = row * gridCols + col;
                
                setTimeout(() => {
                    const heart = document.createElement('div');
                    heart.className = 'overload-heart';
                    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                    
                    // Position in grid with slight randomness
                    const baseX = (col / gridCols) * 100;
                    const baseY = (row / gridRows) * 100;
                    const offsetX = (Math.random() - 0.5) * 10;
                    const offsetY = (Math.random() - 0.5) * 10;
                    
                    // HUGE size - each heart covers roughly 1/6 of screen width
                    const size = 120 + Math.random() * 80; // 120-200px hearts
                    
                    heart.style.cssText = `
                        position: absolute;
                        left: ${baseX + offsetX}%;
                        top: ${baseY + offsetY}%;
                        font-size: ${size}px;
                        opacity: 0;
                        transform: scale(0) rotate(${Math.random() * 40 - 20}deg);
                        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                        z-index: ${9999 + Math.floor(Math.random() * 100)};
                        filter: drop-shadow(0 0 20px rgba(255, 105, 180, 0.8));
                    `;
                    
                    overlay.appendChild(heart);
                    hearts.push(heart);
                    
                    // Pop in animation
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            heart.style.opacity = '1';
                            heart.style.transform = `scale(1) rotate(${Math.random() * 20 - 10}deg)`;
                        });
                    });
                }, index * 30); // Stagger appearance
            }
        }
        
        // After hearts cover screen, switch to Act 2 BEHIND the hearts
        const coverTime = totalHearts * 30 + 400;
        setTimeout(() => {
            // Switch to Act 2 while hearts still cover screen
            if (callback) callback();
            
            // Small delay then fade out hearts to reveal Act 2
            setTimeout(() => {
                // Fade out all hearts simultaneously
                overlay.style.transition = 'opacity 1s ease-out';
                overlay.style.opacity = '0';
                
                // Remove overlay after fade
                setTimeout(() => {
                    overlay.remove();
                }, 1000);
            }, 200);
        }, coverTime);
    }
    
    // 8. Initialize - Check for user interaction to enable audio
    document.body.addEventListener('click', function initAudio() {
        // Just being ready for aduio 
        bgMusic.volume = 0.5;
        document.body.removeEventListener('click', initAudio);
    }, { once: true });
    
    // 9. Optional: Typewriter effect for the pre-text
    const preText = document.querySelector('.pre-text');
    if (preText) {
        const originalText = preText.textContent;
        preText.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                preText.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing after a short delay
        setTimeout(typeWriter, 1000);
    }
    
    // Initialize Act 2 interactions
    setupAct2Interactions();
});

// Helper: set the active act (ensures only one act visible)
function setActiveAct(actId) {
    console.log('Switching to', actId);
    document.querySelectorAll('.act').forEach(a => a.classList.remove('active'));
    const el = document.getElementById(actId);
    if (el) {
        el.classList.add('active');
        window.scrollTo(0, 0);
    } else {
        console.warn('No element with id', actId);
    }
}

// ============================================
// ACT 2 FUNCTIONALITY
// ============================================

// 1. Countdown Timer to Valentine's Day (Feb 14, 00:00 UK time)
function updateCountdown() {
    // Set target date: February 14, 2026, 00:00 UK Time (GMT)
   const targetDate = new Date('February 14, 2026 00:00:00 GMT+0000');
    const now = new Date();
    
    // Calculate time difference in milliseconds
    const timeDifference = targetDate - now;
    
    // If time has already passed (it's Valentine's Day or later)
    if (timeDifference <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        // It's Valentine's Day! Auto-switch to Act 3
        showAct3();
        return;
    }
    
    // Calculate days, hours, minutes, seconds
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
    
    // Update the display with leading zeros
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// 2. Transition from Act 1 to Act 2
function showAct2() {
    // Use centralized act switch
    setActiveAct('act2');

    // Small delay so any exit animations can run
    setTimeout(() => {
        // Start the countdown timer (avoid duplicate intervals)
        if (window._valentineCountdownInterval) clearInterval(window._valentineCountdownInterval);
        updateCountdown();
        window._valentineCountdownInterval = setInterval(updateCountdown, 1000); // Update every second

        // Generate stars in the background
        generateStars();

        // Animate the lines in sequence
        animateLines();

        // Start checking if it's Valentine's Day yet
        startValentineCheck();

        // Play transition sound
        playTransitionSound();
    }, 300);
}

// 2.5 Transition to Reasons Why I Love You page
function showReasonsPage() {
    // Reset the overlay to be visible
    const overlay = document.querySelector('.reasons-overlay');
    if (overlay) {
        overlay.classList.remove('fade-out');
    }
    
    // Switch to reasons page
    setActiveAct('reasons-page');
    
    // After a brief moment, fade out the red overlay
    setTimeout(() => {
        if (overlay) {
            overlay.classList.add('fade-out');
        }
    }, 100);
}

// 2.6 Setup Reason Cards click handlers
function setupReasonCards() {
    // Reasons content - blank for now, will be filled in later
    const reasonsContent = {
        1: "( I love the way you look at me when we are in person, you make me feel as if I'm the only person in the world. I feel seen, not just for who I am but for who I aspire to be in the future. The love and care behind your actions is the reason why I can push myself to my limits. )",
        2: "I love you how remember the tiniest of details/information about me. The club i support, the position I play. Sometimes I feel as if you know me better than myself. You recognise when I'm feeling a certain way. It shows how you really listen to me and how much you love me. Tucking the little pieces of my life into your heart like artifacts hehe.",
        3: "I love the way that you smell. I have a vivid memory of your scent. When i used to be ablet to hug you and be with you. Whenever I was near you, I could inhale that distinct scent hehe. And there's been very few times when I would be walking on the streets and I would catch a scent that smelt so familiar and nostalgic.",
        4: "You know the type of person I am, I look into a persons charateristics and qualities. One thing I treasure is your profound kindness. It's just the small things yennow, how much you love your parents, how you want to help people when you grow up, how you speak kindly to strangers and to people in the public, the infinite patience and love you show to animals and kids. Its an acknowledgement that I am im good hands hehe. All of this makes my heart swell with love. You make my world softer and bearable",
        5: "I love you how perfectly you fit against me . I miss your touch. Whenever i wrap my arms around you, our bodies align as if we were puzzle pieces created for each other. My chin so perfectly rests on your head. In that embrace, every probelm and worry dissolves away. It truly is the most profound comfort I have ever felt and known.",
        6: "I love your beautiful, resilient heart. It's a feeling that is hard to describe. You are a person who is so genuine and down to earth. There is not an inch of negaitivity or hate that brews inside of you. Talking and making conversation with you provides relief and joy to me, and the fact that other peeopl get to do that in person is not fair!!!, I have seen you face disappointment and hurt. You are a sensitive person. You feel deeply, you heal and you choose to move forward with strength. You teach me to stay caring and kind in a tough world.",
        7: "I love the language you taught my heart. Before you, I thought I had an idea on what love was. You showed me that its tenfolds deeper. It is the commitment and constant care we show for each other no matter the cicrcumstance. The selfless and altruistic desire for other's happienss. You have expanded my heart's capacity in ways I never imagined could be possible. I have never loved anyone as much as I love you and it miraculously continues to grow everyday. My love for you is infinite and will continute forever. I realize I'de made mistakes and screw ups. But the way you show me and guide me towards the correct path is something i will always appreciate :)",
        8: "I love the peace that you bring to my soul. In a world that is loud, chaotic and fast-paced. Thinking about you and talking with you brings me peace. I know sometimes it may not seem like it, I may be busy and in a tired mood. But your presence is a sanctuary. The noisy thoughts in my head grow quiet. I cannot wait to be near you, reading in the same room, making love or sharing a quiet drive. All these are things I think of. At the end of the day, when its dark/quiet and I'm sat in bed. I trruly appreciate you my baby. Thank you for making my world more peacful and colorful.",
        9: "I love that you cherish my imperfections. You know the way I am, my stubbornness, my pettiness, my moments of vulnerability. You don't just tolerate them, you embrace them as essential parts of the person you love. I promise to improve the things I lack on. It is a blessing to be loved, but it is a greater blessing to love.",
        10: "I love your deep quite empathy and compassion. You have the incredible ability to feel what others/I feel. Whenever I'm happy, you joy replicates mine and multiplies it. When I'm sad, you sit with me and talk me through my fellings. Your presence is a reassurance that I am never alone. I know I can share my struggles and difficulties with you. Thank you for always hearing me out, taking care of me emotionally and pushing me to go harder.",
        11: "There are countless iterations of the life I have envisioned with you. It isn't a vague dream, I can see us in the future, taking care of each other, still laughing at your stupid jokes, havins sex everyday hehehe. I can see us navigating and conquering life's smallest and biggest challenges. With you, the future isn't a scary unknown. It is a hopeful, and bright horizon I wish to explore with you. I know it is scary given my passport situation, it makes me uneasy too. Btut I promise you I will make it done my baby.",
        12: "I really love the simple act of holding your hand. Our fingers intertwine and to me it is more than just a touch. This distance between has taught me to value the small things. I would go through hell and back just to be able to hold your hand again. I feel calm, courageous in your hands. I remember we started holding hands without locking our fingers hehe, it is a cute memory to look back and think about.",
        13: "I love the chemistry we have with each other, Whether it be physical or purely emotioanl hehe. You are my lover, my soulmate and my best friend. There is no one else I'd rather have. The way we have conversations, the way we make jokes, the way we make each other laugh and smile. Its all so natrual and fun. I could sit and talk about the most random and boring things and you would so intrigued by it hehe. With you, I can let my guard down, I can relax. If fate is real, then we are the prime example hehe. I cherish all the memories we have made, and I cannot wait to create more cute memories with you.",
        14: "I love that we grew up together. We were both young, immature and wildly in love with each other. The love hasn't changed one bit. It's only grown stronger as time has went on. But we both have learnt so much about learning how to love, handling /juggling responsiblities and seeing ourselves become adults. I am forever grateful that god blessed me with someone like you and I would not have it any other way. I can recall a plethora of memories, all the way from primary until now hehe. Bottom line is, I am glad we both got to be in each others memories while growing up. I want to get infinitely more closer with you and to ake care of you with all of my heart.",
        15: "Everyday i learn new things. I go through about my day and return home with new knowledge. But you have been the greatest education of my life. You have taught me the most important things in life, other things simply cannot teach. You have educated my heart on the new depths of patience. Taught my mind, new levels of admiration. My soul, the true meanig of partnership and what love truly means. I understand that love isn't always sweet but its about always showing up not only for ourselves but for the other person. Thank you for making my life better and for making me a better human being simply by being who you are. Everyone would greatly benefit and be happier by having an 'ayu' in their life.",
        16: "I love that I'm able to see the different sides of you, like a dichotomy? hehe. How someone can be so strong and supporting enough to move mountains for people they cherish and love, yet so soft and sensitive. You have a heart of gold and I want you to never stop being yourself, because that is precisely makes me love you more",
        17: "i love that you respect my opinioins and my boundaries that I set. When I tell you about how I feel about you know, smoking or going out clubbbing or house parties. You recognize my feeling and reassure me. I have all my trust in you but sometimes you cannot control what the heart feels and what the mind thinks. Seeing the messages you send me while you are out makes me so incredibly happy, knowing that you thought of me. I appreciate that you understand my concerns and work with me to handle them. Thank you for always considering my thoughts.",
        18: "Theres so many things I love about you, but I specifally want to talk about your whole body hehe. I've never met or seen anyone with a face as adorable as yours. I know you wanna be sexy and trust me you can very sexy when you want to be. But naturally, you are my cute baby. Did I mention that i love your body? The fact that I could stare at your face all day? The fact that I love your thighs? The fact that i love your very delicious looking ass hehe. And I absolutely cannot forget Samantha and Rachel ehehehehh. But GODDD we are so compatible in terms of sex hehehehe. very giggly. We were quite literally made for each other, the way we tease each other and know each other bodies so well, my sensitive little babe. Now I won't go into too much depth here ( i know you wanted more ). I love being frisky with you and I cannot wait for a time where we are frisky every day ehheh. Still don't think you can take all of sebastian though hahaah. And omg i cannot forget that one time where we did things on video call. What do you think, we should do it again soon? :3",
        19: "I KNOWWWW you are going to become a great cook. I have seen some of the things you cooked before. You have described to me the dishes you have made, and I know I would absolutely devour everything that you make. You know that I have a biggg appetite. I cannot wait to have cute little moments where we cook with one another, listem to musicc, danceee. and feed each other : ) i pray for times like these hehe. I will forever continue striving to reach this future with you",
        20: "I love how ambitious you are about your dreams and you want to achieve. You are the type of person that will not let anything stop you from reaching your goals. I may not say this enough but I am extremely proud of you. I am proud of things you have accomplished. I am proud of the person you have become. In an environment, where you are away from your closest ones and your family, I want you to continue being strong, to strengthen your resolve for what you want. Because I know that you will get it. The road may look bumpy and long but I will forever be by your side, cheering you on and supporting you no matter what. So if you have anything you want to talk about or anything worrying you, I am always here for you. Stay strong my baby :)",
        21: "Thank you for being my rock, my wall and my pillar of hope. There are certain things I do not tell people that only you know. I do not express my problems with anyone else, but when I talk to you about them. I feel a weight come of my shoulder, i feel lighter, i feel heard, i feel loved. I reallly do appreciate it, without you I don't know where I would be. I want to take care of you and I'll make sure I am there for you no matter what happens, no matter how terrible you feel, no matter how late I may need to stay up on the phone, I will always be there for you. I'd give up everything to spend my days with you. There are times where my actions may not reflect that, and for that, I am incredibly regretful. You are my Sun and I wish to never leave your orbit. I love you forever :)",
        22: "You can somehow just make me happy and smile for absolutely no reason which I think is incredibly hard and prettty rare. Seeing you get all jiggly and excited about something, makes me want to do it with you. You have this radiating and bright glow about you that I cannot quite explain. Thank you for being with me hehe. And you are single handedly the most pretteist/cutest/sexiest person I have laid my eyes on. You are all I can think of. There is nobody else that even comes close to you. So when you say you look ugly or feel ugly, sometimes I just want to bonk you in the head.",
        23: "You are a part of me, you are my ilfe. When we went on that break, I felt incomplete, I felt as if I was mssing something. Not being able to text you or talk to you felt so weird to me. These are things that are instinctive, like a part of me. After 4 years of being together, you can still make my heart skip a beat. Now you probably hear me say I love you a lot. I love you so much, with the entirity of my heart. I want to love you so much that you get sick of my love. I want to love you until all you think about is my love. I want to be your one and only. I want to love you into the echo of my love fills ever part of your life. I want to love you not to claim you, but to prove to you that you are the most person who has ever lived. I will continue loving you till the universe collapses. I hope you can feel my love :)",
        24: "I may have forgot to add this hehe but you are one very creative and fun human being. I remember being around you was just so fun and exciting LMAO. I guess you were just random and i always had things to look forward with you haha. I know that with you in my life, I would never get bored. We would be doing the most random, fun, and silliest things and still enjoy the small things together. Theres a reason wny everyone thinks you are very fun and funny to hangout with heh. You have a very natural charming attraction towards you.",
        25: "There is abosulutely no way I can sum up my love for you in a 25 different flashcards. I could continue on for eons haha. But i want you to know that. Most of all, I love you for being simply you. The magnificient, wonderful, amazing entirety of who you are. Your mind, your compassionate soul, your relentless and resiliient spirit, your gentle and warm hands, your beautiful and pure heart. I love every single part of it. All of it brought together woven into perfection, into the persom I am so grateful to know and to love. I haven't just found my other half in this universe. I found a whole galaxy in you. And I will spend my lifetime exploring it with awe and love. I don't have to search for reasons to love you, they find me constantly in all the things I mentioned above. My love for you willl never stop growing . I love you. Happy valentines day:)"
    };
    
    const reasonCards = document.querySelectorAll('.reason-card');
    const modal = document.getElementById('reasonModal');
    const modalNumber = document.getElementById('reasonModalNumber');
    const modalText = document.getElementById('reasonModalText');
    const closeModalBtn = document.querySelector('.close-reason-modal');
    
    // Add click handler to each reason card
    reasonCards.forEach(card => {
        card.addEventListener('click', () => {
            const reasonNum = card.getAttribute('data-reason');
            modalNumber.textContent = reasonNum;
            modalText.textContent = reasonsContent[reasonNum] || "";
            modal.classList.add('active');
            playNoteSound();
        });
    });
    
    // Close modal button
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
}

// 3. Generate random stars in the background
function generateStars() {
    const starsContainer = document.querySelector('.stars-container');
    starsContainer.innerHTML = ''; // Clear existing stars
    
    // Create 100 stars
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 3 + 1;
        
        // Random opacity and animation delay
        const opacity = Math.random() * 0.7 + 0.3;
        const delay = Math.random() * 5;
        
        // Apply styles
        star.style.position = 'absolute';
        star.style.left = `${left}%`;
        star.style.top = `${top}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.backgroundColor = 'white';
        star.style.borderRadius = '50%';
        star.style.opacity = opacity;
        star.style.animation = `twinkle ${3 + Math.random() * 4}s infinite ${delay}s`;
        
        starsContainer.appendChild(star);
    }
}

// 4. Animate the lines appearing one by one
function animateLines() {
    const lines = document.querySelectorAll('.line-by-line');
    lines.forEach((line, index) => {
        // Clear any existing animation
        line.style.animation = 'none';
        
        // Trigger reflow to restart animation
        void line.offsetWidth;
        
        // Apply animation with delay
        line.style.animation = `fadeInLine 0.8s ease forwards ${0.5 + index * 0.7}s`;
    });
}

// 5. Interactive Elements in Act 2
function setupAct2Interactions() {
    // Reasons Why I Love You Button - navigates to reasons page
    const loveNoteBtn = document.getElementById('loveNoteBtn');
    
    if (loveNoteBtn) {
        loveNoteBtn.addEventListener('click', () => {
            playNoteSound();
            showReasonsPage();
        });
    }
    
    // Back to Act 2 button from reasons page
    const backToAct2Btn = document.getElementById('backToAct2');
    if (backToAct2Btn) {
        backToAct2Btn.addEventListener('click', () => {
            setActiveAct('act2');
        });
    }
    
    // Setup Reason Cards click handlers
    setupReasonCards();
    
    // Memory Gallery Button
    const memoryBtn = document.getElementById('memoryBtn');
    const memoryGallery = document.getElementById('memoryGallery');
    const closeGalleryBtn = document.querySelector('.close-gallery');
    
    if (memoryBtn) {
        memoryBtn.addEventListener('click', () => {
            memoryGallery.classList.add('active');
            playGallerySound();
        });
        
        closeGalleryBtn.addEventListener('click', () => {
            memoryGallery.classList.remove('active');
        });
        
        // Close gallery when clicking outside
        memoryGallery.addEventListener('click', (e) => {
            if (e.target === memoryGallery) {
                memoryGallery.classList.remove('active');
            }
        });
    }
    
    // Secret Clue Button (Easter egg)
    const secretBtn = document.getElementById('secretBtn');
    if (secretBtn) {
        secretBtn.addEventListener('click', () => {
            // Create a fun secret message
            const clueMessages = [
                "Clue #1: Something sweet is coming your way...",
                "Clue #2: Check your doorstep when the countdown ends!",
                "Clue #3: The best surprises come in packages...",
                "Clue #4: Be ready for something at your door on the 14th!",
                "Clue #5: Hint: It involves chocolate and memories!"
            ];
            
            const randomClue = clueMessages[Math.floor(Math.random() * clueMessages.length)];
            
            // Create a temporary popup
            const cluePopup = document.createElement('div');
            cluePopup.className = 'clue-popup';
            cluePopup.innerHTML = `
                <div class="clue-content">
                    <h4><i class="fas fa-search"></i> Secret Clue Found!</h4>
                    <p>${randomClue}</p>
                    <button class="close-clue">OK</button>
                </div>
            `;
            
            // Add some quick CSS for the popup
            cluePopup.style.position = 'fixed';
            cluePopup.style.top = '0';
            cluePopup.style.left = '0';
            cluePopup.style.width = '100%';
            cluePopup.style.height = '100%';
            cluePopup.style.background = 'rgba(0,0,0,0.7)';
            cluePopup.style.display = 'flex';
            cluePopup.style.justifyContent = 'center';
            cluePopup.style.alignItems = 'center';
            cluePopup.style.zIndex = '2000';
            
            document.body.appendChild(cluePopup);
            
            // Style the clue content
            const clueContent = cluePopup.querySelector('.clue-content');
            clueContent.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)';
            clueContent.style.padding = '30px';
            clueContent.style.borderRadius = '15px';
            clueContent.style.border = '2px solid #ff4d8d';
            clueContent.style.maxWidth = '400px';
            clueContent.style.textAlign = 'center';
            clueContent.style.color = 'white';
            
            clueContent.querySelector('h4').style.color = '#ffccd5';
            clueContent.querySelector('p').style.margin = '20px 0';
            
            const closeClueBtn = cluePopup.querySelector('.close-clue');
            closeClueBtn.style.background = '#ff4d8d';
            closeClueBtn.style.color = 'white';
            closeClueBtn.style.border = 'none';
            closeClueBtn.style.padding = '10px 30px';
            closeClueBtn.style.borderRadius = '25px';
            closeClueBtn.style.cursor = 'pointer';
            closeClueBtn.style.fontSize = '1rem';
            
            // Close the popup
            closeClueBtn.addEventListener('click', () => {
                document.body.removeChild(cluePopup);
                playSecretSound();
            });
            
            // Also close when clicking outside
            cluePopup.addEventListener('click', (e) => {
                if (e.target === cluePopup) {
                    document.body.removeChild(cluePopup);
                    playSecretSound();
                }
            });
        });
    }
    
    // Back to Act 1 Button
    const backBtn = document.getElementById('backToAct1');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            // Switch back to Act 1
            setActiveAct('act1');
        });
    }
}

// 6. Check if it's Valentine's Day yet (auto-advance to Act 3)
function startValentineCheck() {
    // store interval so it can be cleared when switching acts
    if (window._valentineCheckInterval) clearInterval(window._valentineCheckInterval);
    window._valentineCheckInterval = setInterval(() => {
        const targetDate = new Date('February 14, 2026 00:00:00 GMT+0000');
        const now = new Date();

        if (now >= targetDate) {
            clearInterval(window._valentineCheckInterval);
            window._valentineCheckInterval = null;
            console.log("It's Valentine's Day! Time for Act 3!");
            showAct3();
        }
    }, 60000); // Check every minute
}

// 7. Sound effects for Act 2
function playTransitionSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Magical transition sound
        oscillator.frequency.setValueAtTime(329.63, audioContext.currentTime); // E4
        oscillator.frequency.exponentialRampToValueAtTime(523.25, audioContext.currentTime + 0.5); // C5
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
    } catch (e) {
        console.log("Audio not supported or blocked");
    }
}

function playNoteSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(784.00, audioContext.currentTime); // G5
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
    } catch (e) {
        console.log("Audio not supported or blocked");
    }
}

function playGallerySound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (e) {
        console.log("Audio not supported or blocked");
    }
}

function playSecretSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create two oscillators for a richer sound
        const oscillator1 = audioContext.createOscillator();
        const oscillator2 = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator1.connect(gainNode);
        oscillator2.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator1.frequency.setValueAtTime(659.25, audioContext.currentTime); // E5
        oscillator2.frequency.setValueAtTime(830.61, audioContext.currentTime); // G#5
        
        oscillator1.frequency.exponentialRampToValueAtTime(523.25, audioContext.currentTime + 0.3); // C5
        oscillator2.frequency.exponentialRampToValueAtTime(659.25, audioContext.currentTime + 0.3); // E5
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator1.start(audioContext.currentTime);
        oscillator2.start(audioContext.currentTime);
        oscillator1.stop(audioContext.currentTime + 0.5);
        oscillator2.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log("Audio not supported or blocked");
    }
}

// ============================================
// ACT 3 FUNCTIONALITY - VIDEO REVEAL
// ============================================

// 1. Show Act 3 (called when countdown reaches zero)
function showAct3() {
    console.log("🎉 It's Valentine's Day! Showing video...");
    // Clear any Act 2 intervals
    if (window._valentineCountdownInterval) {
        clearInterval(window._valentineCountdownInterval);
        window._valentineCountdownInterval = null;
    }
    if (window._valentineCheckInterval) {
        clearInterval(window._valentineCheckInterval);
        window._valentineCheckInterval = null;
    }

    // Hide countdown section and show video section in Act 2
    setTimeout(() => {
        const countdownSection = document.querySelector('.countdown-section');
        const videoRevealSection = document.getElementById('videoRevealSection');
        const waitingActivities = document.querySelector('.waiting-activities');
        
        if (countdownSection) {
            countdownSection.style.display = 'none';
        }
        // Keep waiting activities visible so buttons remain accessible
        // if (waitingActivities) {
        //     waitingActivities.style.display = 'none';
        // }
        if (videoRevealSection) {
            videoRevealSection.style.display = 'block';
        }

        // Start celebration effects
        startCelebration();

        // Initialize Act 3 features (for video controls)
        setupAct3Features();

        // Play celebration sound
        playCelebrationSound();
    }, 300);
}

// 2. Celebration effects for Act 3
function startCelebration() {
    // Create particles
    createParticles();
    
    // Animate title words
    animateTitleWords();
    
    // Update live time display
    updateLiveTimes();
    setInterval(updateLiveTimes, 60000); // Update every minute
    
    // Animate distance counter
    animateLiveDistance();
}

// 3. Create floating particles
function createParticles() {
    const container = document.querySelector('.particles-container');
    container.innerHTML = '';
    
    const particleCount = 100;
    const colors = ['#ff4d8d', '#ff8ba0', '#ffccd5', '#8a2be2', '#00b4d8'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 10 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        // Apply styles
        particle.style.position = 'absolute';
        particle.style.left = `${left}%`;
        particle.style.top = '100%';
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.borderRadius = '50%';
        particle.style.opacity = Math.random() * 0.5 + 0.3;
        particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
        
        // Animation
        particle.style.animation = `floatUp ${duration}s linear ${delay}s infinite`;
        
        container.appendChild(particle);
    }
    
    // Add CSS for particle animation
    if (!document.querySelector('#particle-animation')) {
        const style = document.createElement('style');
        style.id = 'particle-animation';
        style.textContent = `
            @keyframes floatUp {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// 4. Animate title words with bounce
function animateTitleWords() {
    const titleWords = document.querySelectorAll('.title-word');
    titleWords.forEach((word, index) => {
        // Reset animation
        word.style.animation = 'none';
        void word.offsetWidth; // Trigger reflow
        
        // Apply bounce animation
        word.style.animation = `bounceWord 2s ease infinite ${index * 0.3}s`;
    });
}

// 5. Update live times for Hong Kong and UK
function updateLiveTimes() {
    const now = new Date();
    
    // Hong Kong time (GMT+8)
    const hkTime = new Date(now.getTime() + (8 * 60 * 60 * 1000));
    const hkTimeString = hkTime.toUTCString().split(' ')[4].substring(0, 5);
    
    // UK time (GMT/ GMT+0 in winter, GMT+1 in summer - using GMT for simplicity)
    const ukTimeString = now.toUTCString().split(' ')[4].substring(0, 5);
    
    // Update display
    document.getElementById('hkTime').textContent = hkTimeString;
    document.getElementById('ukTime').textContent = ukTimeString;
}

// 6. Animate live distance counter
function animateLiveDistance() {
    const distanceElement = document.getElementById('liveDistance');
    let distance = 8000;
    
    // Animate to a random slightly different distance
    // (This is just for visual effect - real distance is ~8000km)
    setInterval(() => {
        const variation = Math.random() * 100 - 50; // +/- 50km
        const displayDistance = Math.max(7900, Math.min(8100, distance + variation));
        distanceElement.textContent = Math.round(displayDistance).toLocaleString();
    }, 3000);
}

// 7. Setup Act 3 interactive features
function setupAct3Features() {
    const video = document.getElementById('valentineVideo');
    const afterVideoMessage = document.getElementById('afterVideoMessage');
    const bonusContentBtn = document.getElementById('bonusContentBtn');
    const bonusContent = document.getElementById('bonusContent');
    const closeBonusBtn = document.querySelector('.close-bonus');
    const backToAct2Btn = document.getElementById('backToAct2');
    const backToAct2FromAct3Btn = document.getElementById('backToAct2FromAct3');
    const restartJourneyBtn = document.getElementById('restartJourney');
    const playPauseBtn = document.querySelector('.play-pause');
    const fullscreenBtn = document.querySelector('.fullscreen');
    const progressBar = document.querySelector('.progress');
    
    // A. Video event listeners
    if (video) {
        const videoLoading = document.querySelector('.video-loading');
        
        // Hide loading state when video can play
        video.addEventListener('loadeddata', () => {
            if (videoLoading) {
                videoLoading.style.display = 'none';
            }
        });
        
        video.addEventListener('canplay', () => {
            if (videoLoading) {
                videoLoading.style.display = 'none';
            }
        });
        
        // Show loading state while waiting
        video.addEventListener('waiting', () => {
            if (videoLoading) {
                videoLoading.style.display = 'flex';
            }
        });
        
        // Update progress bar
        video.addEventListener('timeupdate', () => {
            if (progressBar) {
                const progress = (video.currentTime / video.duration) * 100;
                progressBar.style.width = `${progress}%`;
            }
        });
        
        // Show after-video message when video ends
        video.addEventListener('ended', () => {
            afterVideoMessage.classList.add('show');
            
            // Play completion sound
            playCompletionSound();
        });
        
        // Custom play/pause button
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                } else {
                    video.pause();
                    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                }
            });
        }
        
        // Fullscreen button
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => {
                if (!document.fullscreenElement) {
                    video.requestFullscreen().catch(err => {
                        console.log(`Error attempting to enable fullscreen: ${err.message}`);
                    });
                } else {
                    document.exitFullscreen();
                }
            });
        }
        
        // Progress bar click to seek
        document.querySelector('.progress-bar').addEventListener('click', (e) => {
            const rect = e.target.getBoundingClientRect();
            const pos = (e.clientX - rect.left) / rect.width;
            video.currentTime = pos * video.duration;
        });
    }
    
    // B. Bonus content button
    if (bonusContentBtn) {
        bonusContentBtn.addEventListener('click', () => {
            bonusContent.classList.add('active');
            playBonusSound();
        });
    }
    
    // C. Close bonus content
    if (closeBonusBtn) {
        closeBonusBtn.addEventListener('click', () => {
            bonusContent.classList.remove('active');
        });
    }
    
    // Close bonus when clicking outside
    bonusContent.addEventListener('click', (e) => {
        if (e.target === bonusContent) {
            bonusContent.classList.remove('active');
        }
    });
    
    // D. Set up gift links (replace with your actual links)
    const playlistLink = document.getElementById('playlistLink');
    const letterLink = document.getElementById('letterLink');
    const memoriesLink = document.getElementById('memoriesLink');
    
    if (playlistLink) {
        playlistLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('🎵 Playlist link would open here! Replace with your Spotify/Apple Music playlist.');
        });
    }
    
    if (letterLink) {
        letterLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('💌 Love letter would open here! Add your heartfelt letter.');
        });
    }
    
    if (memoriesLink) {
        memoriesLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('📸 Photo album would open here! Add your Google Photos/Instagram album.');
        });
    }
    
    // E. Navigation buttons
    if (backToAct2FromAct3Btn) {
        backToAct2FromAct3Btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            // Scroll to top
            window.scrollTo(0, 0);
            // Switch back to Act 2
            setActiveAct('act2');
        });
    }
    
    if (restartJourneyBtn) {
        restartJourneyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            // Confirm restart
            if (confirm('Would you like to experience the magic from the beginning?')) {
                // Switch to Act 1
                setActiveAct('act1');
                document.querySelector('.fireworks-overlay').classList.remove('active');
            }
        });
    }
    
    // F. Try to autoplay video (with user interaction)
    setTimeout(() => {
        if (video && video.paused) {
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log('Autoplay prevented:', error);
                    // Show play button hint
                    document.querySelector('.video-loading').innerHTML = `
                        <p><i class="fas fa-play-circle" style="font-size: 3rem;"></i></p>
                        <p>Click the play button to start your special message</p>
                    `;
                });
            }
        }
    }, 2000);
}

// 8. Celebration sound
function playCelebrationSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create multiple oscillators for a celebratory chord
        const frequencies = [523.25, 659.25, 783.99]; // C, E, G
        const oscillators = [];
        const gainNodes = [];
        
        frequencies.forEach((freq, i) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(freq * 1.5, audioContext.currentTime + 0.3);
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
            
            oscillators.push(oscillator);
            gainNodes.push(gainNode);
        });
        
        // Start all oscillators
        oscillators.forEach(osc => osc.start(audioContext.currentTime));
        
        // Stop after 1 second
        setTimeout(() => {
            oscillators.forEach(osc => osc.stop(audioContext.currentTime));
        }, 1000);
        
    } catch (e) {
        console.log('Celebration sound failed:', e);
    }
}

// 9. Video completion sound
function playCompletionSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Gentle completion sound
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime); // E5
        oscillator.frequency.exponentialRampToValueAtTime(523.25, audioContext.currentTime + 0.5); // C5
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
        
    } catch (e) {
        console.log('Completion sound failed:', e);
    }
}

// 10. Bonus content sound
function playBonusSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Sparkle sound
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(1000 + Math.random() * 500, audioContext.currentTime);
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                
            }, i * 100);
        }
    } catch (e) {
        console.log('Bonus sound failed:', e);
    }
}