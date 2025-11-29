// localStorage -> aapke browser ke ander data store karna jo ki browser band hone par bhi delete nahi hoga..

// sessionStorage -> ye aapka data temporarily store karta hai matlab ki tab band hua or data gaya.

// cookies -> ye bhi data store karta hai and apka data browser ke cookies naam ki property men save hota hai and ye cookies concept kam data ya light data ke liye hota hai.

//--- local Storage ---//
// store kese kare
// localStorage.setItem("name", "Farhan"); 

// data fetch kese kare
// let val = localStorage.getItem("name");

// remove kese kare
// localStorage.removeItem("name");

// update kese kare || purani value ko overwrite kar dega.
// localStorage.setItem("name", "Siddique");

// -->> local storage me Array and Object store nahi kar sakte  kyunki ye use string bana deta hai, isliye use ham JSON.stringify se store and JSON.parse se get karte hai..!

localStorage.setItem("friends", JSON.stringify(['farha', 'harish', 'naved']))
let friends = JSON.parse(localStorage.getItem("friends"))

// clear //



// --- Session Storage --- //
// store kese kare
// sessionStorage.setItem("name", "srk");

// data fetch kese kare
// let val = sessionStorage.getItem("name")

// remove kese kare
// sessionStorage.removeItem("name");

// --- Cookies --- //

// browser me chota data store karne ke liye cookies ka use karte hai.

// ~4kb == cookies.
//localStorage || sessionstorage = 5mb

// cookies me jo bhi data store karoge wo data page reload par automatically server par jayega.

// set cookie

document.cookie = "email = farhan@gmail.com"