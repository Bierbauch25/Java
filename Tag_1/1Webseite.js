// 1. Die VIP-Liste
const allowedUsers = ["Dieter", "Danny", "Paul", "Robert"];

// 2. Das Bild und der Klick-Effekt
const myImage = document.getElementById("image1");
myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "diddy.gif") {
    myImage.setAttribute("src", "vmnnx8v4oe961.webp");
  } else {
    myImage.setAttribute("src", "diddy.gif");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

// 3. Die Türsteher-Funktion
function setUserName() {
  const myName = prompt("Wait a minute, who are you???");
  
  // Wenn der Nutzer auf Abbrechen klickt, passier nichts
  if (!myName) return; 

  // Hier ist dein reparierter Türsteher-Check!
  if (allowedUsers.includes(myName)) {
    // WENN der Name auf der Liste steht:
    localStorage.setItem("name", myName); // Speichern!
    myHeading.textContent = `Welcome ${myName}`; // Begrüßen!
  } else {
    // WENN der Name NICHT auf der Liste steht:
    alert("You can not Pass!");
  }
}

// 4. Der automatische Start-Check beim Laden der Seite
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Welcome ${storedName}`;
}

// 5. Der Button zum Namen ändern
myButton.onclick = function() {
  setUserName();
};