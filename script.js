let compNum = Math.floor(Math.random() * 100) + 1;

let msg = document.getElementById("msg-hint");
let attemptMsg = document.getElementById("attempt");

let userStatus = document.getElementById("msg-hint");
let numCheck = document.querySelector(".numCheck");
let newGameBtn = document.getElementById("newGame");
let userNum = document.getElementById("input")

let attempt = 0;
attemptMsg.textContent = `Your attempt: ${attempt}`

function check() {

    let val = userNum.value;
    if (val == '') {
        msg.textContent = "The fied not accept empty";
    }
    else {
        val = parseInt(userNum.value);

        attempt++;
        if (val < compNum) {
            msg.textContent = "You guess too close";


        }

        else if (val > compNum) {
            msg.textContent = "You guess too high";
        }

        else {
            msg.textContent = "Congratulations! You won";
            console.log("Congratulations! You won");
            numCheck.style.display = "none"
            newGameBtn.style.display = "block"

        }
        val = userNum.value = ''
    }
    attemptMsg.textContent = `Your attempt: ${attempt}`
}



function newGame() {
    val = userNum.value = ''
    numCheck.style.display = "block"
    newGameBtn.style.display = "none"
    msg.textContent = "";
    attempt = 0
    attemptMsg.textContent = `Your attempt: ${attempt}`
}
