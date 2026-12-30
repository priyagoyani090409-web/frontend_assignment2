
document.addEventListener("DOMContentLoaded", function () {

    // 1. Select heading
    let heading = document.querySelector("#boardTitle");

    // 2. Select urgent notice
    let urgent = document.querySelector("li.urgent");

    // 3. Style urgent notice
    urgent.style.color = "red";
    urgent.style.fontWeight = "bold";
    urgent.style.backgroundColor = "lightyellow";

    // 4. Select notice list and input
    let noticeList = document.querySelector("#noticeList");
    let input = document.querySelector("#newNotice");

    // 5. Initial count
    let count = 3;

    // 6. Read input value
    let text = input.value;

    // 7. Add fourth notice
    noticeList.innerHTML += "<li>" + text + "</li>";

    // 8. Increase count
    count++;

    // 9. Display total notices
    document.querySelector("#noticeCount").textContent =
        "Total notices: " + count;

    // 10. Change heading color
    if (count > 3) {
        heading.style.color = "red";
    }

});
