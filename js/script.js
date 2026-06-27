/* ===========================
        COUNTDOWN
=========================== */

const weddingDate = new Date("December 10, 2026 20:00:00").getTime();

const countdown = setInterval(() => {
  const currentDate = new Date().getTime();

  const difference = weddingDate - currentDate;

  if (difference < 0) {

    clearInterval(countdown);

    document.querySelector(".countdown-text").innerHTML =
    "❤️ We Are Married! Thank you for celebrating with us. ❤️";

    document.getElementById("days").innerHTML = "00";
    document.getElementById("hours").innerHTML = "00";
    document.getElementById("minutes").innerHTML = "00";
    document.getElementById("seconds").innerHTML = "00";

    return;
}
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );

  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;
document.getElementById("hours").innerHTML = String(hours).padStart(2, "0");
document.getElementById("minutes").innerHTML = String(minutes).padStart(2, "0");
document.getElementById("seconds").innerHTML = String(seconds).padStart(2, "0");

}, 1000);


const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-icon");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (!isPlaying) {
        music.play();
        musicBtn.innerHTML = "⏸️";
        isPlaying = true;
    } else {
        music.pause();
        musicBtn.innerHTML = "🎵";
        isPlaying = false;
    }

});

const welcomeScreen = document.getElementById("welcome-screen");
const enterBtn = document.getElementById("enter-btn");

enterBtn.addEventListener("click", () => {

    welcomeScreen.style.animation = "zoomOut .8s forwards";

    setTimeout(() => {

        welcomeScreen.classList.add("hide");

        music.play();

        isPlaying = true;

        musicBtn.innerHTML = "⏸️";
        setTimeout(()=>{
        welcomeScreen.remove();
    },900);

    }, 800);

});

