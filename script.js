function showMessage() {
    document.getElementById("hiddenMessage").style.display = "block";
}

const heartsContainer = document.querySelector(".hearts");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 400);

const balloon = document.getElementById("balloon");
const proposal = document.getElementById("proposal");
const proposalText = document.getElementById("proposalText");
const popSound = document.getElementById("popSound");
const mainContent = document.getElementById("mainContent");

const message = `💍 Will you marry me? 💍

I am waiting for you in Japan to build a happy life together.

Mg, don't forget —
You are a good person,
a smart man for me.

I believe in you.
You can do it too ❤️`;

function typeWriter(text, i = 0) {
    if (i < text.length) {
        proposalText.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
        setTimeout(() => typeWriter(text, i + 1), 40);
    }
}

balloon.addEventListener("click", () => {
    popSound.play();
    bgMusic.play();
    balloon.style.display = "none";

    mainContent.classList.add("blur");
    proposal.style.display = "block";

    typeWriter(message);
});
