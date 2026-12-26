// Sayfa yönlendirme animasyonu
function navigateTo(url) {
  document.body.style.opacity = "0";
  setTimeout(() => {
      history.pushState(null, null, url); // Geçmişe ekleme yap
      window.location.href = url;
  }, 300);
}

  document.getElementById("city").addEventListener("change", function() {
    var city = this.value;
    var districtSelect = document.getElementById("district");
    districtSelect.innerHTML = "<option value=''>İlçe Seç</option>";

    if (city === "İstanbul") {
      districtSelect.innerHTML += "<option value='Kadıköy'>Kadıköy</option><option value='Beşiktaş'>Beşiktaş</option>";
    } else if (city === "Ankara") {
      districtSelect.innerHTML += "<option value='Çankaya'>Çankaya</option><option value='Keçiören'>Keçiören</option>";
    } else if (city === "İzmir") {
      districtSelect.innerHTML += "<option value='Konak'>Konak</option><option value='Bornova'>Bornova</option>";
    }
  });


  function searchLocations() {
    alert("Seçilen şehir ve ilçeye göre haritayı güncellemek için API entegrasyonu gerekir.");
  }
  document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector(".help-btn");

    button.addEventListener("mouseenter", function () {
        button.style.transform = "scale(1.1) perspective(500px) rotateX(5deg) rotateY(5deg)";
        button.style.transition = "transform 0.3s ease-out";
    });

    button.addEventListener("mouseleave", function () {
        button.style.transform = "scale(1) perspective(500px) rotateX(0deg) rotateY(0deg)";
    });
});

document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".container .nav-link");
  const navbarToggler = document.querySelector(".container .navbar-toggler");

  navLinks.forEach((link) => {
    link.addEventListener("mouseover", () => {
      link.style.transition = "all 0.3s ease-in-out";
      link.style.opacity = "0.7";
    });

    link.addEventListener("mouseout", () => {
      link.style.opacity = "1";
    });
  });

  navbarToggler.addEventListener("click", function () {
    this.classList.toggle("active");
  });

  navbarToggler.addEventListener("mouseover", function () {
    this.style.transition = "all 0.3s ease-in-out";
    this.style.opacity = "0.7";
  });

  navbarToggler.addEventListener("mouseout", function () {
    this.style.opacity = "1";
  });
});