// Toggle Dropdown Menu
document.getElementById("menuBtn").onclick = function() {
  let menu = document.getElementById("dropdownMenu");
  menu.style.display = (menu.style.display === "block") ? "none" : "block";
};

// Close dropdown when clicked outside
window.onclick = function(event) {
  if (!event.target.closest('#menuBtn') && !event.target.closest('#dropdownMenu')) {
    document.getElementById("dropdownMenu").style.display = "none";
  }
};

// Close dropdown when a menu link is clicked
document.querySelectorAll("#dropdownMenu a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("dropdownMenu").style.display = "none";
  });
});



// Open Cart
document.getElementById("cartBtn").onclick = function() {
  document.getElementById("cartModal").style.display = "block";
};

// Close Cart
function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

// Close modal when clicking outside
window.onclick = function(event) {
  let modal = document.getElementById("cartModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

function toggleBenefit(element) {
  const card = element.parentElement;
  const details = element.nextElementSibling;

  if (details.style.display === "block") {
    details.style.display = "none";
    card.classList.remove("open");
  } else {
    details.style.display = "block";
    card.classList.add("open");
  }
}


const products = [
  "Carrot Soap",
  "Beetroot Soap",
  "Charcoal Soap",
  "Coffee Soap",
  "Kuppaimeni Soap",
  "Rice Flour Soap",
  "Urad Dal Soap",
  "Neem Soap",
  "Aloe Vera Soap",
  "Turmeric Soap"
];


// Wishlist Toggle
function toggleWishlist(el) {
  el.classList.toggle("active");
  if (el.classList.contains("active")) {
    el.innerHTML = "❤️"; // filled
    alert("Added to Wishlist!");
  } else {
    el.innerHTML = "♡"; // outline
    alert("Removed from Wishlist!");
  }
}

// Ratings
document.querySelectorAll(".product-card").forEach(card => {
  const stars = card.querySelectorAll(".star");
  const ratingValue = card.querySelector(".rating-value");

  stars.forEach(star => {
    star.addEventListener("click", () => {
      let value = star.getAttribute("data-value");

      stars.forEach(s => {
        if (s.getAttribute("data-value") <= value) {
          s.classList.add("active");
        } else {
          s.classList.remove("active");
        }
      });

      ratingValue.textContent = value;
    });
  });
});



