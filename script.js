

document.addEventListener("DOMContentLoaded", () => {
    const listItems = document.querySelectorAll(".animated-list li");
  
    listItems.forEach((item, index) => {
      item.style.animationDelay = `${index * 0.3}s`;
    });
  
    // Sayfa yönlendirme fonksiyonu
    function navigateTo(url) {
      document.body.style.opacity = "0";
      setTimeout(() => {
          history.pushState(null, null, url); // Geçmişe ekleme yap
          window.location.href = url;
      }, 300);
  }
    
 
    // Yönlendirme butonlarını hedefle
    const buttons = document.querySelectorAll(".btn, .back-btn");
  
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        let targetUrl = button.getAttribute("data-url");
        if (targetUrl) {
          navigateTo(targetUrl);
        } else {
          console.log("Hata: Buton yönlendirme URL'si eksik!");
        }
      });
    });
  
    // **Yeni eklenen hover efekti**
    const sections = document.querySelectorAll(".info-section");
  
    sections.forEach((section) => {
      section.addEventListener("mouseover", () => {
        if (section.classList.contains("before")) {
          section.style.background = "#e57373"; // Daha koyu kırmızı
          section.style.boxShadow = "0px 8px 20px rgba(183, 28, 28, 0.8)";
        } else if (section.classList.contains("during")) {
          section.style.background = "#81c784"; // Daha koyu yeşil
          section.style.boxShadow = "0px 8px 20px rgba(0, 128, 0, 0.8)";
        } else if (section.classList.contains("after")) {
          section.style.background = "#ffb74d"; // Daha koyu turuncu
          section.style.boxShadow = "0px 8px 20px rgba(255, 165, 0, 0.8)";
        }
      });
  
      section.addEventListener("mouseout", () => {
        if (section.classList.contains("before")) {
          section.style.background = "#ffcdd2"; // Eski soluk kırmızıya dön
          section.style.boxShadow = "0px 2px 6px rgba(0, 0, 0, 0.1)";
        } else if (section.classList.contains("during")) {
          section.style.background = "#c8e6c9"; // Eski soluk yeşile dön
          section.style.boxShadow = "0px 2px 6px rgba(0, 0, 0, 0.1)";
        } else if (section.classList.contains("after")) {
          section.style.background = "#fff9c4"; // Eski soluk sarıya dön
          section.style.boxShadow = "0px 2px 6px rgba(0, 0, 0, 0.1)";
        }
      });
    });
  });