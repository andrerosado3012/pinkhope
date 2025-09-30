// Toggle extra tip
document.getElementById("toggleInfo").addEventListener("click", function() {
  const info = document.getElementById("extraInfo");
  if (info.style.display === "none") {
    info.style.display = "block";
  } else {
    info.style.display = "none";
  }
});

// Contact form submission
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for contacting us! We’ll get back to you soon.");
});