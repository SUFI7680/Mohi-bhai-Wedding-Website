// Reveal animation
const reveals = document.querySelectorAll('.reveal-up');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.9;

  reveals.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Countdown Timer
const targetDate = new Date("June 3, 2026 11:30:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").innerText = days;
  document.getElementById("cd-hours").innerText = hours;
  document.getElementById("cd-minutes").innerText = minutes;
  document.getElementById("cd-seconds").innerText = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Wishes section
async function submitWish() {

  const name = document.getElementById("wish-name").value.trim();
  const message = document.getElementById("wish-message").value.trim();

  if (!name || !message) return;

  try {

    await addDoc(collection(db, "wishes"), {
      name: name,
      message: message,
      createdAt: new Date()
    });

    document.getElementById("wish-name").value = "";
    document.getElementById("wish-message").value = "";

    loadWishes();

  } catch (error) {
    console.error("Error adding wish:", error);
  }
}

async function loadWishes() {

  const wishesList = document.getElementById("wishes-list");

  wishesList.innerHTML = "";

  const q = query(collection(db, "wishes"));

  const querySnapshot = await getDocs(q);

  querySnapshot.forEach((doc) => {

    const data = doc.data();

    const wishItem = document.createElement("div");

    wishItem.className = "wish-item";

    wishItem.innerHTML = `
      <div class="wish-item__name">${data.name}</div>
      <div class="wish-item__msg">${data.message}</div>
    `;

    wishesList.prepend(wishItem);

  });
}

window.addEventListener("load", loadWishes);