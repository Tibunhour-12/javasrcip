"use strict"
    const yesButton = document.getElementById("yes-button");
    const noButton = document.getElementById("no-button");

    noButton.addEventListener("click", () => {

      yesButton.classList.toggle("scale-150");
      
    });
    yesButton.addEventListener("click", () => {
        alert("good boy! 😊");
    });