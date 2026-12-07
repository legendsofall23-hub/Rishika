
// ==========================================
// Meow's LITTLE WORLD 💖
// Complete interactive script
// ==========================================

// ------------------------------------------
// 1. OPENING SCREEN
// ------------------------------------------

const introScreen = document.getElementById("introScreen");
const enterBtn = document.getElementById("enterBtn");

if (introScreen && enterBtn) {
  enterBtn.addEventListener("click", () => {
    introScreen.classList.add("hide");

    setTimeout(() => {
      introScreen.style.display = "none";
    }, 950);
  });
}

// ------------------------------------------
// 2. FLOATING SPARKLES ✨
// ------------------------------------------

function createSparkles() {
  const layer = document.createElement("div");
  layer.className = "sparkle-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  const symbols = ["✨", "✧", "✦", "♡"];

  for (let i = 0; i < 38; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";

    sparkle.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.animationDelay = Math.random() * 15 + "s";
    sparkle.style.animationDuration =
      10 + Math.random() * 15 + "s";

    sparkle.style.fontSize =
      10 + Math.random() * 15 + "px";

    layer.appendChild(sparkle);
  }
}

createSparkles();

// ------------------------------------------
// 3. BIRTHDAY COUNTDOWN 🎂
// ------------------------------------------

function updateCountdown() {
  // Age is measured from 12 December 2008 and keeps increasing every second.
  const birthDate = new Date(2008, 11, 12, 0, 0, 0);
  const now = new Date();
  let years = now.getFullYear() - birthDate.getFullYear();
  let lastBirthday = new Date(now.getFullYear(), 11, 12, 0, 0, 0);

  if (now < lastBirthday) {
    years -= 1;
    lastBirthday = new Date(now.getFullYear() - 1, 11, 12, 0, 0, 0);
  }

  const elapsed = Math.max(0, now.getTime() - lastBirthday.getTime());
  const days = Math.floor(elapsed / 86400000);
  const hours = Math.floor((elapsed % 86400000) / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);

  const values = {
    years: String(years).padStart(2, "0"),
    days: String(days).padStart(3, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0")
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ------------------------------------------
// 4. MEMORY PHOTOS — loaded directly from GitHub
// ------------------------------------------

// ------------------------------------------
// 5. PHOTO BOOTH 📸
// ------------------------------------------

const photoUpload = document.getElementById("photoUpload");
const boothGallery = document.getElementById("boothGallery");

const PHOTO_STORAGE_KEY = "meowLittleWorldPhotos";

function getSavedPhotos() {
  try {
    return JSON.parse(localStorage.getItem(PHOTO_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function displayBoothPhotos() {
  if (!boothGallery) return;

  boothGallery.innerHTML = "";

  const photos = getSavedPhotos();

  photos.forEach((photo, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "booth-photo";

    const image = document.createElement("img");
    image.src = photo;
    image.alt = `Photo booth memory ${index + 1}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", "Remove photo");

    removeButton.addEventListener("click", () => {
      const updatedPhotos = getSavedPhotos();
      updatedPhotos.splice(index, 1);

      localStorage.setItem(
        PHOTO_STORAGE_KEY,
        JSON.stringify(updatedPhotos)
      );

      displayBoothPhotos();
    });

    wrapper.appendChild(image);
    wrapper.appendChild(removeButton);
    boothGallery.appendChild(wrapper);
  });
}

if (photoUpload) {
  photoUpload.addEventListener("change", async event => {
    const files = Array.from(event.target.files || []);
    const savedPhotos = getSavedPhotos();

    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;

      const dataURL = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;

        reader.readAsDataURL(file);
      });

      savedPhotos.push(dataURL);
    }

    try {
      localStorage.setItem(
        PHOTO_STORAGE_KEY,
        JSON.stringify(savedPhotos)
      );

      displayBoothPhotos();
    } catch {
      alert(
        "Your browser storage is full. Try adding fewer or smaller photos."
      );
    }

    photoUpload.value = "";
  });
}

displayBoothPhotos();

// ------------------------------------------
// 6. SECRET CORNER 🔐
// ------------------------------------------

const secretPassword = document.getElementById("secretPassword");
const unlockSecret = document.getElementById("unlockSecret");
const secretFeedback = document.getElementById("secretFeedback");
const secretMessage = document.getElementById("secretMessage");

function checkSecret() {
  if (!secretPassword || !secretFeedback || !secretMessage) return;

  const enteredPassword = secretPassword.value.trim().toLowerCase();

  if (enteredPassword === "meow") {
    secretFeedback.textContent = "You found the secret! 💖";
    secretMessage.hidden = false;
  } else {
    secretFeedback.textContent = "Ahaa u are Wrong !!! 😂";
    secretMessage.hidden = true;
  }
}

if (unlockSecret) {
  unlockSecret.addEventListener("click", checkSecret);
}

if (secretPassword) {
  secretPassword.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      checkSecret();
    }
  });
}

// ------------------------------------------
// 7. FINAL SURPRISE 💌
// ------------------------------------------

const finalReveal = document.getElementById("finalReveal");
const finalMessage = document.getElementById("finalMessage");

if (finalReveal && finalMessage) {
  finalReveal.addEventListener("click", () => {
    finalMessage.hidden = false;
    finalReveal.textContent = "Your surprise is open 💖";
    finalReveal.disabled = true;
  });
}

// ==========================================
// END OF MEOW'S LITTLE WORLD 💖
// ==========================================
