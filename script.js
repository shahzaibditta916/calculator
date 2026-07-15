let button = document.querySelectorAll(".button");
let screen = document.querySelector("#screen");

button.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.innerText === "C") {
      screen.innerText = "";
    } else if(btn.innerText === "="){
       const result = screen.innerText = eval(screen.innerText);
       console.log(result);
    }
    else{
     screen.innerText += btn.innerText;
    }

    });
  });
