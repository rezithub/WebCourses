const plusicon = document.querySelector(".plus-icon");
const minusicon = document.querySelector(".minus-icon");
const number = document.querySelector("#number");
const restart = document.querySelector(".restart");
const the_text = document.querySelector(".showcount-title");
function plusnumber() {
    if (number.textContent >= 5) {
        // the_text.textContent = "LIMIT! BUY PRO FOR >5";
        the_text.innerHTML = "LIMIT! BUY PRO FOR >5";
        return;
    }
    number.textContent++;
}
function decreasenumber() {
    if (number.textContent <= 0) {
        return;
    }
    if (number.textContent <= 5) {
        the_text.textContent = "REZA COUNTER";
    }
    number.textContent--;
}
function restartnum() {
    number.textContent = 0;
    the_text.textContent = "REZA COUNTER";
}
plusicon.addEventListener("click"
    , plusnumber);
minusicon.addEventListener("click", decreasenumber);
restart.addEventListener("click", restartnum);


document.addEventListener("keydown",plusnumber)
