const scroller = document.querySelector(".scroller");
const root = document.documentElement;

function updateProgress() {
    const range = root.scrollHeight - root.clientHeight;
    const progress = range > 0 ? root.scrollTop / range : 0;
    scroller.style.width = `${Math.min(1, Math.max(0, progress)) * 100}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
window.addEventListener("pageshow", updateProgress);

if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);
}

updateProgress();
