const button = document.getElementById("messageButton");
const message = document.getElementById("message");

button.addEventListener("click", function() {

    if (message.textContent === "") {
        message.textContent =
            "You just made your first interactive website! ♡";
    } else {
        message.textContent = "";
    }

});
