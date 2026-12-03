
let greetings = [
    "Welcome back!",
    "Have a great day!",
    "Keep smiling!",
    "Stay happy!"
];

let user = {
    name: "SHEROZ MALIK",
    favoriteColor: "blue"
};


let button = document.getElementById("showButton");
let output = document.getElementById("output");
button.addEventListener("click", function() {

    output.innerHTML = "<p>Hello, " + user.name + "!</p>";

    if (user.favoriteColor === "blue") {
        output.style.color = "blue";
    } else {
        output.style.color = "green";
    }

    for (let i = 0; i < greetings.length; i++) {
        output.innerHTML += "<p>" + greetings[i] + "</p>";
    }

});