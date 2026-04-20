function login() {
  var username = document.getElementById("username").value;

  if (username === "") {
    alert("Enter username");
    return;
  }

  localStorage.setItem("username", username);
  window.location.href = "dashboard.html";
}

function ask() {
  var q = document.getElementById("question").value.toLowerCase();
  var ans = "";

  if (q.includes("python")) {
    ans = "Python is a programming language.";
  } 
  else if (q.includes("html")) {
    ans = "HTML is used to create web pages.";
  } 
  else if (q.includes("photosynthesis")) {
    ans = "Photosynthesis is how plants make food using sunlight.";
  } 
  else {
    ans = "I will help you soon!";
  }

  document.getElementById("answer").innerText = ans;
}

function goBack() {
  window.location.href = "index.html";
}