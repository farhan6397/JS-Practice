// Dom manipulation
// html se element select karna
// text badalna
// html badalna
// css badalna
// attribute badalna
// event listeners

// console.log(document.URL);
// console.log(document.dir);
// console.log(document.title);
// console.log(document.head);
// console.log(document.body);
// console.log(document.images);
// console.log(document.links);
// console.log(document.forms[0]);

// GETELEMENTBYID //

// GETEMENTBYCLASSNAME //

// GETELEMENTBYTAGNAME //

// let btn = document.getElementById("btn")

// let h1 = document.getElementById("myH1")
// h1.textContent = "changed h1"

// let h1 = document.querySelector("myH1")
// h1.textContent = "h1 change by querySelector"

// let h1 = document.getElementById("myH1")
// h1.innerHTML = "<i>hey!</i>"
// h1.hidden = true;

// Attribute Manipulation //

// getAttribute //
// setAttribute //

// let a = document.querySelector("a");
// a.setAttribute("href", "https://www.google.com");
// console.log(a);

// console.log(a.getAttribute("href")); //attribute ki value dega

// let img = document.querySelector("img");
// img.setAttribute(
//   "src",
//   "https://imgs.search.brave.com/PueTkNB7r3kYqxHMBs8_fCIstuvuHNpTi3H56d0k8c0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDYv/MTM2LzM0NS9zbWFs/bC9sZXR0ZXJpbmct/cHJhY3RpY2Utd3Jp/dGluZy13b3Jrc2hl/ZXQtaGFuZHdyaXRp/bmctc3ltYm9sLWZp/bGxpbmctcGF0dGVy/bi1jYWxsaWdyYXBo/aWMtbGV0dGVyLXMt/bGVhcm5pbmctc2tp/bGxzLXBhcGVyLXBh/Z2UtY2FsbGlncmFw/aHktbGV0dGVycy1z/LWJhY2tncm91bmQt/cGhvdG8uSlBH"
// );
// a.removeAttribute("href"); // attribute ki value hata dega.
// console.log(a);

// Creating Elements //
// jaha bhi element ki jarurat ho.

// let h2 = document.createElement("h2")
// h2.textContent = "This is h2"
// // document.body.append(h2) // last me ayega.
// document.body.prepend(h2) // starting me ayega.

// // Remove child or Element
// document.body.removeChild(h2)

// CREATE AND APPEND //
// let h3 = document.createElement("h3")
// h3.textContent = "hey me bahar se aaya hu"
// document.querySelector("div").append(h3)

// JS SE CSS BADALNA //
// let h1 = document.querySelector("h1")
// h1.style.color = "blue"
// h1.style.backgroundColor = "red"
// h1.style.fontFamily = "Gilroy"
// console.log(h1);

// Adding ClassList //
// let h1 = document.querySelector("h1")
// h1.classList.add("myClass")

// Remove the class //
// let h1 = document.querySelector("h1")
// h1.classList.remove("myClass")

// Toggle the class
// let h1 = document.querySelector("h1")
// h1.classList.toggle("myClass")

// console.log(h1);

