// Load header into #header
document.addEventListener("DOMContentLoaded", () => {
  fetch("header.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("site-header").innerHTML = data;
    });
});




// Inject header.html into all pages
document.addEventListener("DOMContentLoaded", () => {
  fetch("header.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("site-header").innerHTML = data;

      // After header is injected, attach menu toggle event
      const toggle = document.getElementById("menu-toggle");
      const navLinks = document.querySelector(".nav-links");

      if (toggle && navLinks) {
        toggle.addEventListener("click", () => {
          navLinks.classList.toggle("show");
        });
      }
    });
});





// Inject head.html
fetch("head.html")
  .then(res => res.text())
  .then(data => {
    document.querySelector("head").insertAdjacentHTML("beforeend", data);
  });




 // Footer injection
fetch("footer.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("site-footer").innerHTML = data;
  });






// abroad education page accordion

const items = document.querySelectorAll('.accordion-item');
const imageBox = document.getElementById('accordionImage');

items.forEach(item => {
  const header = item.querySelector('.accordion-header');
  header.addEventListener('click', () => {
    // Close all other items
    items.forEach(i => {
      i.classList.remove('active');
      i.querySelector('.toggle-icon').textContent = '+';
    });

    // Open clicked one
    item.classList.add('active');
    header.querySelector('.toggle-icon').textContent = '-';

    // Update left image
    const newImage = item.getAttribute('data-image');
    imageBox.src = newImage;
  });
});



// Slider abroad education page

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {             // 👈 mobile first
      slidesPerView: 1,
    },
    700: {           // 👈 tablet
      slidesPerView: 2,
    },
    900: {           // 👈 desktop
      slidesPerView: 3,
    }
  }
});











//     document.addEventListener("DOMContentLoaded", () => {
//   const form = document.getElementById("contactForm");
//   const messageBox = document.getElementById("formMessage");

//   form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const formData = new FormData(form);
//     try {
//       const response = await fetch(form.action, {
//         method: "POST",
//         body: formData
//       });

//       if (response.ok) {
//         messageBox.style.display = "block";
//         messageBox.style.color = "green";
//         messageBox.textContent = "✅ Form submitted successfully. We will get back to you soon!";
//         form.reset();
//       } else {
//         throw new Error("Submission failed");
//       }
//     } catch (error) {
//       messageBox.style.display = "block";
//       messageBox.style.color = "red";
//       messageBox.textContent = "❌ Something went wrong. Please try again.";
//     }
//   });
// });








// document.addEventListener("DOMContentLoaded", function () {
//   const form = document.getElementById("contactForm");
//   const successMsg = document.getElementById("successMessage");

//   form.addEventListener("submit", function (e) {
//   e.preventDefault(); // Prevent default for custom handling

//   fetch(form.action, {
//     method: "POST",
//     body: new FormData(form),
//   })
//     .then((response) => {
//       if (response.ok) {
//         successMsg.classList.add("show");
//         form.reset();
//         setTimeout(() => {
//           successMsg.classList.remove("show");
//         }, 4000);
//       } else {
//         alert("There was a problem submitting the form. Please try again.");
//       }
//     })
//     .catch(() => {
//       alert("Network error — please try again later.");
//     });
// });
// });






document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const messageBox = document.getElementById("formMessage");

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // Stop redirect

    const formData = new FormData(form);
    messageBox.style.display = "block";
    messageBox.style.color = "#555";
    messageBox.textContent = "⏳ Sending your message...";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        messageBox.className = "success";
        messageBox.textContent = "✅ Your form was submitted successfully. Our team will get back to you soon.";
        form.reset();
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      messageBox.className = "error";
      messageBox.textContent = "❌ Something went wrong. Please try again.";
    }
  });
});


