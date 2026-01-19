document.addEventListener("DOMContentLoaded", () => {
    // --- ELEMENTS ---
    const captchaScreen = document.getElementById("captchaScreen");
    const loginScreen = document.getElementById("loginScreen");
    const challengeModal = document.getElementById("challengeModal");
    const successModal = document.getElementById("successModal");
    
    const captchaTrigger = document.getElementById("captchaTrigger");
    const mainCheckbox = document.getElementById("mainCheckbox");
    const captchaSubmitBtn = document.getElementById("captchaSubmitBtn");
    
    const imageGrid = document.getElementById("imageGrid");
    const verifyChallengeBtn = document.getElementById("verifyChallengeBtn");
    
    const loginForm = document.getElementById("loginForm");
    const loginBtn = document.getElementById("loginBtn");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");

    let isVerified = false;

    // --- CAPTCHA LOGIC ---
    captchaTrigger.addEventListener("click", () => {
        if (!isVerified) {
            challengeModal.classList.remove("hidden");
            generateGrid();
        }
    });

    function generateGrid() {
        imageGrid.innerHTML = "";
        const items = ["🐶", "🐱", "🐶", "🐱", "🐱", "🐶", "🐶", "🐱", "🐶"]; // 6 Dogs
        items.sort(() => Math.random() - 0.5);
        items.forEach((item) => {
            const div = document.createElement("div");
            div.classList.add("grid-item");
            div.textContent = item;
            div.onclick = () => div.classList.toggle("selected");
            imageGrid.appendChild(div);
        });
    }

    verifyChallengeBtn.addEventListener("click", () => {
        const selected = document.querySelectorAll(".grid-item.selected");
        if (selected.length > 0) {
            challengeModal.classList.add("hidden");
            isVerified = true;
            mainCheckbox.classList.add("checked");
            captchaSubmitBtn.disabled = false;
        } else {
            alert("Please select the Dogs 🐶");
        }
    });

    captchaSubmitBtn.addEventListener("click", () => {
        captchaScreen.style.display = "none";
        loginScreen.classList.remove("hidden");
    });

    // --- LOGIN FORM LOGIC ---
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const user = usernameInput.value.trim();
        const pass = passwordInput.value.trim();

        if (user === "" || pass === "") {
            // Shake effect for error
            loginBtn.style.backgroundColor = "#d32f2f";
            loginBtn.textContent = "Please fill all fields";
            setTimeout(() => {
                loginBtn.style.backgroundColor = "#003366";
                loginBtn.textContent = "Sign In";
            }, 1000);
            return;
        }

        // Show Loading State
        loginBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying...';
        loginBtn.disabled = true;

        setTimeout(() => {
            // Show Success Modal
            successModal.classList.remove("hidden");
            loginBtn.innerHTML = "Sign In";
            loginBtn.disabled = false;
        }, 1500);
    });
});