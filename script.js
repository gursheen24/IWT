document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("name").value;
  document.getElementById("result").innerText = "Thank you, " + name + "! Your message was sent.";
  this.reset();
});