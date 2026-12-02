// 1. GLOBAL VARIABLES
var map;
var selectedPolygon = null;
var buildingLayers = [];
var userMarker, userCircle;
var isFirstLocation = true;

// 2. INITIALIZE MAP
map = L.map("map", {
  maxZoom: 18,
  minZoom: 15,
  zoomSnap: 0.25,
  zoomDelta: 0.25,
  wheelPxPerZoomLevel: 120,
  wheelDebounceTime: 40,
}).setView(campusData.center, campusData.zoom);

L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom: 18,
    attribution: "Tiles &copy; Esri",
  },
).addTo(map);

// Add a metric scale (meters/kilometers) to the bottom left
L.control
  .scale({
    metric: true, // Show meters/km
    imperial: false, // Hide miles/feet
    position: "bottomleft",
  })
  .addTo(map);

// 3. BUILDING SEARCH INTERFACE
function createBuildingSearch() {
  const searchContainer = document.createElement("div");
  searchContainer.id = "building-search";

  searchContainer.innerHTML = `
    <input
      type="text"
      id="buildingSearchInput"
      placeholder="Search for a building..."
      autocomplete="off"
    />
    <div id="buildingSearchResults"></div>
  `;

  document.getElementById("map").appendChild(searchContainer);
}

createBuildingSearch();


// 3. UPDATED CLOSE FUNCTION
window.closeDrawer = function () {
  var drawer = document.getElementById("drawer");
  if (drawer) {
    drawer.classList.remove("active");
    drawer.classList.remove("expanded"); // Reset expansion on close
  }

  // Reset building highlights
  if (selectedPolygon) {
    selectedPolygon.setStyle({ fillOpacity: 0, opacity: 0 });
    selectedPolygon = null;
  }
};

// SHARED BUILDING SELECTION FUNCTION
function selectBuilding(bldg, polygon) {
  if (selectedPolygon) {
    selectedPolygon.setStyle({
      fillOpacity: 0,
      opacity: 0
    });
  }

  polygon.setStyle({
    fillOpacity: 0.5,
    opacity: 1
  });

  selectedPolygon = polygon;

  var center = polygon.getBounds().getCenter();
  var targetPoint = map.project(center, 18).add([0, 90]);
  var targetLatLng = map.unproject(targetPoint, 18);

  map.flyTo(targetLatLng, 18, {
    animate: true,
    duration: 1
  });

  var drawer = document.getElementById("drawer");

  document.getElementById("drawer-title").innerText = bldg.name;
  document.getElementById("drawer-content").innerHTML = bldg.details;

  drawer.classList.remove("expanded");
  drawer.classList.add("active");
}

// 4. BUILDING GENERATOR (With Peek & Expand Logic)
function renderBuildings() {
  const styles = {
    dormStyle: {
      color: "#2c3e50",
      fillColor: "#3498db",
    },

    classStyle: {
      color: "#1b5e20",
      fillColor: "#4caf50",
    },

    adminStyle: {
      color: "#a85d12",
      fillColor: "#e67e22",
    },

    commercialStyle: {
      color: "#6c3483",
      fillColor: "#9b59b6",
    },

    healthStyle: {
      color: "#922b21",
      fillColor: "#e74c3c",
    },

    artStyle: {
      color: "#9a7d0a",
      fillColor: "#f1c40f",
    },

    boundaryStyle: {
      color: "#2ecc71",
      fillColor: "transparent",
      weight: 4,
      dashArray: "10, 10",
      interactive: false,
    },

    defaultStyle: {
      color: "#333",
      fillColor: "#999",
    },
  };

  campusData.buildings.forEach(function (bldg) {
    var s = styles[bldg.type + "Style"] || styles.defaultStyle;

    // Check if this is a university boundary
    var isBoundary = bldg.type === "boundary";

    var polygon = L.polygon(bldg.coords, {
      color: s.color,
      fillColor: s.fillColor,
      // Boundaries are visible immediately; buildings start invisible
      fillOpacity: isBoundary ? 0.05 : 0,
      opacity: isBoundary ? 1 : 0,
      weight: s.weight || 2,
      dashArray: s.dashArray || null,
      interactive: isBoundary ? false : true,
      bubblingMouseEvents: false,
    }).addTo(map);

    if (!isBoundary) {
      buildingLayers.push({
        building: bldg,
        polygon: polygon,
      });
    }

    // Only add to click-list if it's an actual building
    if (!isBoundary) {
      polygon.on("click", function (e) {
        if (e.originalEvent) {
          L.DomEvent.stopPropagation(e.originalEvent);
        }

        // Reset previously selected building highlight
        if (selectedPolygon) {
          selectedPolygon.setStyle({ fillOpacity: 0, opacity: 0 });
        }

        this.setStyle({ fillOpacity: 0.5, opacity: 1 });
        selectedPolygon = this;

        // Focus logic
        var center = this.getBounds().getCenter();
        var targetPoint = map.project(center, 18).add([0, 90]);
        var targetLatLng = map.unproject(targetPoint, 18);

        map.flyTo(targetLatLng, 18, { animate: true, duration: 1 });

        // Update Bottom Sheet
        var drawer = document.getElementById("drawer");
        document.getElementById("drawer-title").innerText = bldg.name;
        document.getElementById("drawer-content").innerHTML = bldg.details;

        drawer.classList.remove("expanded");
        drawer.classList.add("active");
      });
    }
  });
}

// 5. BUILDING SEARCH LOGIC
function setupBuildingSearch() {
  const input = document.getElementById("buildingSearchInput");
  const results = document.getElementById("buildingSearchResults");

  const buildings = campusData.buildings.filter(
    (building) => building.type !== "boundary"
  );

  input.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();

    results.innerHTML = "";

    if (!query) {
      results.style.display = "none";
      return;
    }

    const matches = buildings.filter((building) =>
      building.name.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      results.innerHTML = "<div class='no-results'>No buildings found</div>";
      results.style.display = "block";
      return;
    }

    matches.forEach((building) => {
      const item = document.createElement("div");
      item.className = "search-result";
      item.textContent = building.name;

      item.addEventListener("click", function () {
        const layer = buildingLayers.find((item) => item.building === building);

        if (layer) {
          layer.polygon.fire("click");
        }

        input.value = building.name;
        results.style.display = "none";
      });

      results.appendChild(item);
    });

    results.style.display = "block";
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      const firstResult = results.querySelector(".search-result");

      if (firstResult) {
        firstResult.click();
      }
    }
  });
  document.addEventListener("click", function (e) {
    if (!document.getElementById("building-search").contains(e.target)) {
      results.style.display = "none";
    }
  });
}

// 5. CLICK TO EXPAND LOGIC
// Toggles the drawer height when the user taps it
document.getElementById("drawer").addEventListener("click", function (e) {
  // Don't toggle if they click the close button or drag handle
  if (e.target.closest(".close-btn") || e.target.closest(".drag-handle"))
    return;
  this.classList.toggle("expanded");
});

// 6. GPS TRACKING
var isTracking = false;

function onLocationFound(e) {
  var radius = e.accuracy / 2;

  if (!userMarker) {
    userMarker = L.circleMarker(e.latlng, {
      radius: 8,
      fillColor: "#007AFF",
      color: "white",
      weight: 2,
      fillOpacity: 1,
    }).addTo(map);

    userCircle = L.circle(e.latlng, radius).addTo(map);
  } else {
    userMarker.setLatLng(e.latlng);
    userCircle.setLatLng(e.latlng).setRadius(radius);
  }

  if (isFirstLocation) {
    map.setView(e.latlng, 17);
    isFirstLocation = false;
  }
}

function onLocationError(e) {
  alert(
    "Unable to get your location. Please check your GPS permissions and try again.",
  );
  map.stopLocate();
  isTracking = false;
}

map.on("locationfound", onLocationFound);
map.on("locationerror", onLocationError);

window.toggleTracking = function () {
  if (isTracking) {
    map.stopLocate();
    isTracking = false;

    if (userMarker) {
      map.removeLayer(userMarker);
      userMarker = null;
    }

    if (userCircle) {
      map.removeLayer(userCircle);
      userCircle = null;
    }

    return;
  }

  isFirstLocation = true;
  isTracking = true;

  map.locate({
    watch: true,
    enableHighAccuracy: true,
    setView: false,
  });
};

// 7. START
renderBuildings();
setupBuildingSearch();

map.on("click", function () {
  closeDrawer();
});

// --- DEVELOPER TOOL: Building Coordinate Picker ---

const ENABLE_COORDINATE_PICKER = false;

if (ENABLE_COORDINATE_PICKER) {
  let activePoints = [];

  let activePolygon = L.polygon([], {
    color: "red",
    dashArray: "5, 5",
  }).addTo(map);

  map.on("click", function (e) {
    const lat = e.latlng.lat.toFixed(6);
    const lng = e.latlng.lng.toFixed(6);

    activePoints.push([parseFloat(lat), parseFloat(lng)]);
    activePolygon.setLatLngs(activePoints);

    console.log("Added point:", [lat, lng]);
  });

  map.on("dblclick", function () {
    if (activePoints.length < 3) {
      alert("Click at least 3 points to define a building area!");
      return;
    }

    const coordString = JSON.stringify(activePoints);

    navigator.clipboard.writeText(coordString).then(() => {
      alert(
        "Building Coordinates Copied!\n\nPaste this into your data.js for the 'coords' field.",
      );

      activePoints = [];
      activePolygon.setLatLngs([]);
    });
  });
}
