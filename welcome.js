const contentBtn = document.getElementById("contentBtn");
const contentMenu = document.getElementById("contentMenu");

contentBtn.addEventListener("click", function(event) {
    contentMenu.classList.toggle("show");
    event.stopPropagation();
});

// prevent closing when clicking inside menu
contentMenu.addEventListener("click", function(event) {
    event.stopPropagation();
});

// close ONLY if clicking outside
document.addEventListener("click", function(event) {
    if (!contentMenu.contains(event.target) && event.target !== contentBtn) {
        contentMenu.classList.remove("show");
    }
});