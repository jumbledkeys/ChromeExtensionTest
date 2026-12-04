const TARGET_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
function checkUrl() {
    if (document.title.includes("[1]+")) {
        window.location.href = TARGET_URL;
    }
}