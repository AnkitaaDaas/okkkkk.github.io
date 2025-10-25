// function showGhost() {
//     const ghost = document.createElement('img');
//     ghost.src = "LL.png"; // reliable ghost PNG
//     ghost.className = "ghost";

//     // Random initial position
//     ghost.style.left = Math.random() * (window.innerWidth - 100) + "px";
//     ghost.style.top = Math.random() * (window.innerHeight - 100) + "px";

//     document.body.appendChild(ghost);

//     // Click to remove ghost early
//     ghost.onclick = () => {
//         alert("👻 You caught the ghost! 🎉");
//         ghost.remove();
//     }

//     // After 3 seconds, make ghost cover the whole page
//     setTimeout(() => {
//         ghost.style.left = "0";
//         ghost.style.top = "0";
//         ghost.style.width = "100vw";  // full width
//         ghost.style.height = "100vh"; // full height
//     }, 3000);
// }

// // Show ghost after 2 seconds
// setTimeout(showGhost, 2000);


// Show ghost
// Floating cute stickers
// Floating cute stickers
function createSticker(src) {
    const sticker = document.createElement('img');
    sticker.src = src;
    sticker.className = 'sticker';
    sticker.style.left = Math.random() * (window.innerWidth - 60) + "px";
    sticker.style.top = Math.random() * (window.innerHeight - 60) + "px";
    document.body.appendChild(sticker);
}

const stickers = [
    
    "jhgu.png"  // heart
];

for (let i = 0; i < 6; i++) {
    const src = stickers[Math.floor(Math.random() * stickers.length)];
    createSticker(src);
}

// Confetti function
function showConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = ['#ff69b4','#ffb6c1','#ffa500','#00ffff','#ffff00'][Math.floor(Math.random()*5)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '0px';
        confetti.style.zIndex = 9999;
        confetti.style.opacity = 0.7;
        confetti.style.pointerEvents = 'none';
        confetti.style.transition = 'all 3s linear';
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.style.top = window.innerHeight + 'px';
        }, 50);

        setTimeout(() => confetti.remove(), 3000);
    }
}

// Ghost surprise instantly full screen
function showGhost() {
    const ghost = document.createElement('img');
    ghost.src = "nn.jpg"; // playful ghost
    ghost.className = 'ghost';

    // Make it instantly full screen
    ghost.style.left = "0";
    ghost.style.top = "0";
    ghost.style.width = "100vw";
    ghost.style.height = "100vh";

    ghost.onclick = () => {
        alert("👻 Boo! Just kidding 😜 You’re too cute! 💖");
        ghost.remove();
        showConfetti();
    }

    document.body.appendChild(ghost);
}

// Show ghost immediately after message appears
setTimeout(showGhost, 4000); // 4s to let message settle
