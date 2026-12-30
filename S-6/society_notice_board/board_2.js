let title = document.getElementById("boardTitle");

// task=1: change society heading

title.innerHTML = <span>Green valley society</span>;

// task 1: update date
let date = document.getElementById("boardDate");
date.innerHTML = "Updated: 28 dec";

// task 2: select urgent notice
let urgentNotice = document.querySelector("li.urgent");

// apply inline style using javascript

urgentNotice.computedStyleMap.color = "red";
urgentNotice.computedStyleMap.fontWeight="bold"
