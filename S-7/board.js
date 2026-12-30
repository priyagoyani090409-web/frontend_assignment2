let newNotice = document.getElementById("newNotice");
let addBtn = document.getElementById("addBtn");
let clearBtn = document.getElementById("clearBtn");

let noticeList = document.getElementById("noticeList");
let noticeCount = document.getElementById("noticeCount");

let category = document.getElementById("category");
let charCount = document.getElementById("charCount");

let borderColor = "orange";

// Category change
category.onchange = function () {

    if (category.value === "Maintenance") {
        borderColor = "orange";
    }
    else if (category.value === "Event") {
        borderColor = "green";
    }
    else if (category.value === "Security") {
        borderColor = "red";
    }

};

// Function to add notice
function addNotice() {

    let text = newNotice.value.trim();

    // Check empty input
    if (text === "") {

        alert("Write a notice first");

        return;

    }

    // Create new list item
    let li = document.createElement("li");

    li.innerText = text;

    li.style.borderLeft = "5px solid " + borderColor;
    li.style.padding = "10px";
    li.style.margin = "5px";

    noticeList.appendChild(li);

    // Update count
    noticeCount.innerText = noticeList.children.length;

    // Clear input
    newNotice.value = "";
    charCount.innerText = "0";

}

// Add button click
addBtn.addEventListener("click", addNotice);

// Enter key functionality
newNotice.addEventListener("keyup", function (event) {

    if (event.key === "Enter") {

        addNotice();

    }
    else {

        charCount.innerText = event.target.value.length;

    }

});

// Clear all notices
clearBtn.onclick = function () {

    noticeList.innerHTML = "";

    noticeCount.innerText = "0";

};