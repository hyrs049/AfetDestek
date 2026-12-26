function showTab(tabId) {
    var tabs = document.querySelectorAll(".tab-content");
    tabs.forEach(tab => {
        tab.classList.remove("active");
        tab.style.opacity = "0";
        tab.style.transform = "scale(0.9)";
    });

    setTimeout(() => {
        document.getElementById(tabId).classList.add("active");
        document.getElementById(tabId).style.opacity = "1";
        document.getElementById(tabId).style.transform = "scale(1)";
    }, 100);
}
function navigateTo(url) {
    document.body.style.opacity = "0";
    setTimeout(() => {
        history.pushState(null, null, url); // Geçmişe ekleme yap
        window.location.href = url;
    }, 300);
}

  
