document.getElementById("today").textContent =
  new Date().toLocaleDateString("mn-MN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
