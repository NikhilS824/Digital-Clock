const clockElement = document.getElementById("clock");
const dateElement = document.getElementById("date");

function updateClock() {
    const now = new Date();

    // Display local time in 24-hour HH:MM:SS format.
    const time = [
        now.getHours(),
        now.getMinutes(),
        now.getSeconds()
    ]
        .map(value => String(value).padStart(2, "0"))
        .join(":");

    clockElement.textContent = time;

    dateElement.textContent = now.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function updateCountdown() {
    const now = new Date();
    const nextNewYear = new Date(now.getFullYear() + 1, 0, 1);
    const difference = Math.max(0, nextNewYear - now);

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

// Run immediately so the page does not wait for the first interval.
updateClock();
updateCountdown();

// Refresh both displays once per second.
setInterval(updateClock, 1000);
setInterval(updateCountdown, 1000);
