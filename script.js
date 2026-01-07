document.addEventListener("DOMContentLoaded", function() {
    const greetingBox = document.getElementById("greeting");
    const now = new Date();
    const hour = now.getHours();
    let text = "";

    if (hour >= 5 && hour < 12) {
        text = "Selamat Pagi ☀️";
    } else if (hour >= 12 && hour < 15) {
        text = "Selamat Siang 🌤️";
    } else if (hour >= 15 && hour < 18) {
        text = "Selamat Sore 🌅";
    } else {
        text = "Selamat Malam 🌙";
    }

    if (greetingBox) {
        greetingBox.innerText = text;
    }
});