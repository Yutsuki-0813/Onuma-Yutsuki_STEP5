const colors = ["lightblue", "lightgreen", "lightcoral"];
let currentIndex = 0;

function changeStyle() {
    const box = document.getElementById("colorBox");
    box.style.backgroundColor = colors[currentIndex];
    currentIndex = (currentIndex + 1) % colors.length;
}
