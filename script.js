let addnote = document.querySelector("#add-note");
let formcontainer = document.querySelector(".form-container");
let closeForm = document.querySelector(".closeForm");


function savetolocalstorage (obj){
    if (localStorage.getItem("tasks") ===  null){
    let oldtasks = [];
    oldtasks.push(obj);
    localStorage.setItem("tasks" ,JSON.stringify(oldtasks));
    }
    else{
        let oldtasks = localStorage.getItem("tasks");
        oldtasks = JSON.parse(oldtasks);
        oldtasks.push(obj);
        localStorage.setItem("tasks" ,JSON.stringify(oldtasks));
    }
}


addnote.addEventListener("click", function () {
    formcontainer.style.display = "inline";
});

closeForm.addEventListener("click",function(){
    formcontainer.style.display = "none";
    form.reset();
});


let form = document.querySelector("form");

// Image URL input
let imageInput = document.querySelector('input[placeholder="https://example.com/photo.jpg"]');

// Full Name input
let nameInput = document.querySelector('input[placeholder="Enter full name"]');

// Home Town input
let homeTownInput = document.querySelector('input[placeholder="Enter home town"]');

// Purpose input
let purposeInput = document.querySelector('input[placeholder="e.g., Quick appointment note"]');

// All category radio buttons
let categoryInputs = document.querySelectorAll('input[name="category"]');

// Submit button
let submitBtn = document.querySelector(".submit-btn");


form.addEventListener("submit", function (evt) {
    evt.preventDefault();

    let image = imageInput.value.trim();
    let name = nameInput.value.trim();
    let homeTown = homeTownInput.value.trim();
    let purpose = purposeInput.value.trim();

    let selected = false;
    categoryInputs.forEach(function(cat){
    if(cat.checked){
        selected = cat.value;
    }
});

    if (image === "") {
    alert("Please enter an image URL.");
    return;
}

if (name === "") {
    alert("Please enter your full name.");
    return;
}

if (homeTown === "") {
    alert("Please enter your home town.");
    return;
}

if (purpose === "") {
    alert("Please enter the purpose.");
    return;
}


if (!selected) {
    alert("Please select a category.");
    return;
}

savetolocalstorage ({
    image,
    name,
    homeTown,
    purpose,
    selected
});

form.reset();
formcontainer.style.display = "none";

showcards();
});

let stackContainer = document.querySelector(".stack");

function showcards() {
    // FIX 1: Add "|| []" to prevent the null error if storage is empty
    let alltasks = JSON.parse(localStorage.getItem("tasks")) || [];

    
    // FIX 2: Stop the function from crashing if it can't find the .stack div
    if (!stackContainer) {
        console.error("Wait! The .stack container hasn't loaded in the HTML yet.");
        return; 
    }
    
    stackContainer.innerHTML = "";
    
    // Notice I changed "tasks" to "task" here (singular). It's best practice!
    alltasks.forEach(function (task) {
    // Create card container
    const card = document.createElement("div");
    card.classList.add("card");

    // Avatar image
    const avatar = document.createElement("img");
    avatar.src = task.image;
    avatar.alt = "profile";
    avatar.classList.add("avatar");
    card.appendChild(avatar);

    // Name
    const name = document.createElement("h2");
    name.textContent = task.name;
    card.appendChild(name);

    // Info: Home town
    const hometownInfo = document.createElement("div");
    hometownInfo.classList.add("info");

    const hometownLabel = document.createElement("span");
    hometownLabel.textContent = "Home town";
    const hometownValue = document.createElement("span");
    hometownValue.textContent = task.homeTown;

    hometownInfo.appendChild(hometownLabel);
    hometownInfo.appendChild(hometownValue);
    card.appendChild(hometownInfo);

    // Info: Bookings
    const bookingsInfo = document.createElement("div");
    bookingsInfo.classList.add("info");

    const bookingsLabel = document.createElement("span");
    bookingsLabel.textContent = "Purpose";
    const bookingsValue = document.createElement("span");
    bookingsValue.textContent = task.purpose;

    const categoryText = document.createElement("span");
    categoryText.textContent = task.selected;
    categoryText.classList.add("category-tag");
    card.appendChild(categoryText);

    bookingsInfo.appendChild(bookingsLabel);
    bookingsInfo.appendChild(bookingsValue);
    card.appendChild(bookingsInfo);

    // Buttons container
    const buttonsDiv = document.createElement("div");
    buttonsDiv.classList.add("buttons");

    // Call button
    const callBtn = document.createElement("button");
    callBtn.classList.add("call");
    callBtn.innerHTML = '<i class="ri-phone-line"></i> Call';

    // Message button
    const msgBtn = document.createElement("button");
    msgBtn.classList.add("msg");
    msgBtn.textContent = "Message";

    // Append buttons
    buttonsDiv.appendChild(callBtn);
    buttonsDiv.appendChild(msgBtn);

    // Append buttonsDiv to card
    card.appendChild(buttonsDiv);

    // Finally, add the card to the DOM (for example, inside a container)
    stackContainer.appendChild(card);
  });
}
showcards();



document.querySelector(".card");

function updateStack() {
  const cards = document.querySelectorAll(".stackContainer.card");

  for (let i = 0; i < cards.length && i < 3; i++){
    const card = cards[i];
    card.style.zIndex = 3 - i;
    card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.02})`;
    card.style.opacity = `${1 - i * 0.02}`;
  }
}

upBtn.addEventListener("click", function () {
  let lastChild = stackContainer.lastElementChild;
  if (lastChild) {
    stackContainer.insertBefore(lastChild, stackContainer.firstElementChild);
    // update
    updateStack();
  }
});
downBtn.addEventListener("click", function () {
  const firstChild = stackContainer.firstElementChild;
  if (firstChild) {
    stackContainer.appendChild(firstChild);
    // update
    updateStack();
  }
});