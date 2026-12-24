// Open Surprise Button
function startSurprise() {

    document.getElementById("welcome").style.display = "none";

    document.getElementById("mainContent").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createHeart();
}


// Floating Hearts Animation
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const emojis = ["💗", "💕", "🌸", "🦋", "💖"];

    heart.innerHTML = emojis[
        Math.floor(Math.random() * emojis.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 18) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}


// Slow Floating Animation
setInterval(createHeart, 1200);


// Welcome Page Animation
window.addEventListener("load", function() {

    console.log("A Little Surprise For You ❤️");

});
