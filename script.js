let formSearch = document.querySelector(".search");
let search = document.getElementById("search");
let daftarJuara = document.querySelectorAll(".career-container");

formSearch.addEventListener("submit", function (event) {
  event.preventDefault();

  let input = search.value.trim();

  daftarJuara.forEach(function (juara) {
    if (juara.dataset.year.includes(input)) {
      juara.style.display = "";
    } else {
      juara.style.display = "none";
    }
  });

  document.getElementById("career").scrollIntoView({
    behavior: "smooth"
  });
});

let warnaNavbar = document.querySelectorAll(".navbar");

warnaNavbar.forEach(function (menu) {
  menu.addEventListener("click", function () {
    warnaNavbar.forEach(function (item) {
      item.classList.remove("active");
    });

    menu.classList.add("active");
  });
});

let buttonTeam = document.querySelectorAll(".teksTabel");

buttonTeam.forEach(function (button) {
  button.addEventListener("click", function() {
    let tabelteam = button.nextElementSibling;
    let tabelTerbuka = button.getAttribute("aria-expanded") === "true";
  
    tabelteam.hidden = tabelTerbuka;
    button.setAttribute("aria-expanded", !tabelTerbuka);
  });
});

let buttonFavorite = document.querySelectorAll(".favoriteButton");

buttonFavorite.forEach(function (tombol) {
  tombol.addEventListener("click", function() {
    let favorit = tombol.classList.toggle("dipilih");

    tombol.textContent = favorit ? "♥" : "♡";
  });
});
