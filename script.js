const heading = document.getElementById("main-heading");
const button = document.getElementById("change");
 button.addEventlistener("click", () => {
   heading.textContent = "this is the new heading";
   heading.style.color = " pink";

const para = documet.createElement("p");
    para.textContent = "this is a new paragraph added";
    document.body.appendchild(para);

 })