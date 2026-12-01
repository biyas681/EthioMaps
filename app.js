// Sidebar Elements
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const closeSidebar = document.getElementById("closeSidebar");

// --- Sidebar Logic ---

menuToggle.onclick = () => {
  sidebar.classList.add("active");
  overlay.classList.add("active");
};

const hideSidebar = () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
};

closeSidebar.onclick = hideSidebar;
overlay.onclick = hideSidebar;

// --- Filter & Search Logic ---

function filterMaps() {
  const searchValue = document.getElementById("uniSearch").value.toLowerCase();
  const cards = document.querySelectorAll(".uni-card");
  const activeTab = document
    .querySelector(".tab-btn.active")
    .innerText.toLowerCase();

  cards.forEach((card) => {
    const name = card.getAttribute("data-name").toLowerCase();
    const region = card.getAttribute("data-region").toLowerCase(); // Match Search Input
    const matchesSearch = name.includes(searchValue); // Match Sidebar Category (Region)
    const matchesTab =
      activeTab === "all regions" || region.includes(activeTab.split(" ")[0]);

    if (matchesSearch && matchesTab) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function filterCategory(region) {
  // Update Active Tab UI
  const tabs = document.querySelectorAll(".tab-btn");

  tabs.forEach((tab) => {
    tab.classList.remove("active");

    if (
      tab.innerText.trim().toLowerCase() ===
      (region === "all" ? "all regions" : region)
    ) {
      tab.classList.add("active");
    }
  });

  // Apply the selected region filter
  filterMaps();

  // Auto-close sidebar on mobile
  if (window.innerWidth < 768) {
    hideSidebar();
  }
}
// Disable Right-Click
document.addEventListener("contextmenu", (event) => event.preventDefault());

// Disable keyboard shortcuts for DevTools (F12, Ctrl+Shift+I)
document.onkeydown = function (e) {
  if (e.keyCode == 123) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode == "I".charCodeAt(0)) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode == "C".charCodeAt(0)) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode == "J".charCodeAt(0)) return false;
  if (e.ctrlKey && e.keyCode == "U".charCodeAt(0)) return false;
};
