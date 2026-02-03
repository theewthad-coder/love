const messages = [
    "เราไม่รู้หรอกว่าอนาคตจะเป็นยังไง",
    "แต่เรารู้ว่า… ตอนนี้เราอยากคุยกับเธอทุกวัน 😊",
    "ถ้าเธอเหงา เราขอเป็นคนข้าง ๆ ได้มั้ย 💕",
    "เธอคือเหตุผลที่ทำให้รอยยิ้มเราง่ายขึ้น 😳"
];

document.getElementById("randomText").innerText =
    messages[Math.floor(Math.random() * messages.length)];

let heartInterval = setInterval(createHeart, 600);

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (16 + Math.random() * 24) + "px";
    heart.style.animationDuration = (2 + Math.random() * 2) + "s";

    document.getElementById("heart-container").appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
}

function showLove() {
    document.getElementById("loveText").style.display = "block";

    // 💥 หยุดแบบช้า แล้วเร่งหัวใจ
    clearInterval(heartInterval);
    heartInterval = setInterval(createHeart, 120);

    // 💖 ยิงหัวใจรัวทันที
    for (let i = 0; i < 30; i++) {
        setTimeout(createHeart, i * 50);
    }
}
