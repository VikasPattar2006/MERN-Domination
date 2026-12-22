let counter = document.getElementById("counter");
let incrementBtn = document.getElementById("increment");
let decrementBtn = document.getElementById("decrement");
let resetBtn = document.getElementById("reset");

let count = 0;

function updateCounter() {
    counter.innerText = count;
    if (count > 0) {
        counter.style.color = "green";
    } else if (count < 0) {
        counter.style.color = "red";
    } else {
        counter.style.color = "black";
    }
}

incrementBtn.addEventListener("click", function() {
    count++;
    updateCounter();
});

decrementBtn.addEventListener("click", function() {
    count--;
    updateCounter();
});

resetBtn.addEventListener("click", function() {
    count = 0;
    updateCounter();
});