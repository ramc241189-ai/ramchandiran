// Smooth Scroll

function scrollToSection(id) {

  document.getElementById(id).scrollIntoView({ behavior: "smooth" });

}

// Contact Form (Demo)

document.querySelector("form").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("Thank you, your message has been sent!");

  this.reset();

});