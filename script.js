setTimeout(function () {
    document.getElementById("intro").classList.add("hide");
}, 3000);

function updateIcon() {
    const icon = document.getElementById("modeIcon");

    if (document.body.classList.contains("dark")) {
        icon.innerHTML = "☀️";
    } else {
        icon.innerHTML = "🌙";
    }
}

function toggleDark() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

    updateIcon();
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

updateIcon();

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

const hiddenElements = document.querySelectorAll(".hidden");

hiddenElements.forEach((el) => observer.observe(el));