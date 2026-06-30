// // 












// // =======================
// // Back To Top Button
// // =======================

// const topBtn = document.getElementById("topBtn");

// window.addEventListener("scroll", () => {

//     if (window.scrollY > 300) {
//         topBtn.style.display = "block";
//     } else {
//         topBtn.style.display = "none";
//     }

// });

// topBtn.addEventListener("click", () => {

//     window.scrollTo({
//         top: 0,
//         behavior: "smooth"
//     });

// });


// // =======================
// // Navbar Scroll Effect
// // =======================

// const navbar = document.querySelector(".navbar");

// window.addEventListener("scroll", () => {

//     if (window.scrollY > 50) {

//         navbar.style.background = "#111";
//         navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.4)";
//         navbar.style.padding = "15px 80px";

//     } else {

//         navbar.style.background = "transparent";
//         navbar.style.boxShadow = "none";
//         navbar.style.padding = "20px 80px";

//     }

// });


// // =======================
// // EmailJS Contact Form
// // =======================

// // استبدلي القيم دي بالقيم الحقيقية من EmailJS
// emailjs.init("YOUR_PUBLIC_KEY");

// const form = document.getElementById("contact-form");

// if (form) {

//     form.addEventListener("submit", function (e) {

//         e.preventDefault();

//         emailjs.sendForm(
//             "YOUR_SERVICE_ID",
//             "YOUR_TEMPLATE_ID",
//             this
//         )

//         .then(() => {

//             alert("Message Sent Successfully!");
//             form.reset();

//         })

//         .catch((error) => {

//             console.error(error);
//             alert("Failed To Send Message!");

//         });

//     });

// }

















// =======================
// Back To Top Button
// =======================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =======================
// Navbar Scroll Effect
// =======================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "#111";
        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.4)";
        navbar.style.padding = "15px 80px";

    } else {

        navbar.style.background = "transparent";
        navbar.style.boxShadow = "none";
        navbar.style.padding = "20px 80px";

    }

});


// =======================
// EmailJS Contact Form
// =======================

// استبدلي القيم دي بالقيم الحقيقية من EmailJS
emailjs.init("YOUR_PUBLIC_KEY");

const form = document.getElementById("contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        emailjs.sendForm(
            "YOUR_SERVICE_ID",
            "YOUR_TEMPLATE_ID",
            this
        )

        .then(() => {

            alert("Message Sent Successfully!");
            form.reset();

        })

        .catch((error) => {

            console.error(error);
            alert("Failed To Send Message!");

        });

    });

}









// =======================
// Burger Menu Toggle
// =======================

const burger = document.getElementById("burger");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

// قفل القايمة لما تضغطي على أي لينك
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        burger.classList.remove("active");
        navLinks.classList.remove("active");
    });
});