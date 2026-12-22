/* =========================================================
   RESEARCH MAP
   Sean Buckley - Personal Research Website

   Leaflet.js interactive research locations map
   Compatible with Minimal Mistakes / GitHub Pages
   ========================================================= */

(function () {

  "use strict";

  // -------------------------------------------------------
  // 1. Wait until the page has fully loaded
  // -------------------------------------------------------

  window.addEventListener("load", function () {

    const mapElement = document.getElementById("research-map");

    // Stop if the map container does not exist
    if (!mapElement) {
      return;
    }

    // -----------------------------------------------------
    // 2. Check whether Leaflet has loaded
    // -----------------------------------------------------

    if (typeof L === "undefined") {

      console.error(
        "Leaflet.js could not be loaded. Check research-map.html."
      );

      mapElement.textContent =
        "The interactive research map is currently unavailable.";

      return;
    }

    // -----------------------------------------------------
    // 3. Load research location data
    // -----------------------------------------------------

    let locations = [];

    try {

      const dataElement =
        document.getElementById("research-map-data");

      if (!dataElement) {
        throw new Error("Research location data element not found.");
      }

      locations = JSON.parse(dataElement.textContent);

      if (!Array.isArray(locations)) {
        throw new Error("Research locations must be an array.");
      }

    } catch (error) {

      console.error(
        "Unable to load research locations:",
        error
      );

      mapElement.textContent =
        "Research location information is unavailable.";

      return;
    }

    // -----------------------------------------------------
    // 4. Initialise the map
    // -----------------------------------------------------

    const map = L.map(mapElement, {

      // Prevent accidental zooming while scrolling the page
      scrollWheelZoom: false,

      // Enable normal map interaction
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,

      // Display zoom controls
      zoomControl: true

    });

    // Initial view centred on Australia
    map.setView([-30.0, 133.0], 4);

     /* Recalculate map dimensions after loading */

setTimeout(function () {
  m.invalidateSize();
}, 300);
     
    // -----------------------------------------------------
    // 5. Add OpenStreetMap tiles
    // -----------------------------------------------------

    const tileLayer = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">' +
          'OpenStreetMap contributors</a>',

        maxZoom: 18,
        minZoom: 3,

        // Avoid excessive tile loading
        updateWhenIdle: true
      }
    );

    tileLayer.addTo(map);

    // -----------------------------------------------------
    // 6. Add research location markers
    // -----------------------------------------------------

    const markerCoordinates = [];

    locations.forEach(function (location) {

      const latitude = Number(location.lat);
      const longitude = Number(location.lon);

      // Skip invalid coordinates
      if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
      ) {
        console.warn(
          "Skipping invalid research location:",
          location
        );
        return;
      }

      const marker = L.marker([
        latitude,
        longitude
      ]).addTo(map);

      // ---------------------------------------------------
      // 7. Build popup content
      // ---------------------------------------------------

      // Use DOM elements instead of injecting raw HTML
      // to avoid issues with special characters.

      const popupContainer =
        document.createElement("div");

      popupContainer.className =
        "research-map-popup";

      // Location name
      const heading =
        document.createElement("strong");

      heading.textContent =
        location.name || "Research location";

      popupContainer.appendChild(heading);

      // Research description
      if (location.description) {

        const description =
          document.createElement("p");

        description.textContent =
          location.description;

        popupContainer.appendChild(description);
      }

      // Optional geographic region
      if (location.region) {

        const region =
          document.createElement("p");

        region.className = "research-map-region";

        region.textContent =
          "Region: " + location.region;

        popupContainer.appendChild(region);
      }

      // Optional precision information
      if (location.precision) {

        const precision =
          document.createElement("small");

        precision.textContent =
          "Location precision: " + location.precision;

        popupContainer.appendChild(precision);
      }

      // Publication or research link
      if (location.link) {

        const linkContainer =
          document.createElement("p");

        const link =
          document.createElement("a");

        link.href = location.link;

        link.textContent =
          "View related research →";

        link.target = "_blank";
        link.rel = "noopener noreferrer";

        linkContainer.appendChild(link);

        popupContainer.appendChild(linkContainer);
      }

      // Attach popup to marker
      marker.bindPopup(popupContainer, {

        maxWidth: 260,
        minWidth: 180,

        // Keep popup within the visible map
        autoPan: true,

        // Padding when repositioning
        autoPanPadding: [20, 20]

      });

      markerCoordinates.push([
        latitude,
        longitude
      ]);

    });

    // -----------------------------------------------------
    // 8. Automatically fit map to research locations
    // -----------------------------------------------------

    if (markerCoordinates.length > 0) {

      const bounds = L.latLngBounds(markerCoordinates);

      map.fitBounds(bounds, {

        padding: [30, 30],

        // Prevent excessive zooming
        maxZoom: 7

      });

    }

    // -----------------------------------------------------
    // 9. Recalculate dimensions after page rendering
    // -----------------------------------------------------

    // Fix partially displayed or missing map tiles.
    setTimeout(function () {

      map.invalidateSize({
        pan: false
      });

    }, 300);

    // -----------------------------------------------------
    // 10. Automatically respond to container resizing
    // -----------------------------------------------------

    if (typeof ResizeObserver !== "undefined") {

      const resizeObserver = new ResizeObserver(function () {

        map.invalidateSize({
          pan: false
        });

      });

      resizeObserver.observe(mapElement);

    }

    // -----------------------------------------------------
    // 11. Recalculate map when browser is resized
    // -----------------------------------------------------

    window.addEventListener("resize", function () {

      map.invalidateSize({
        pan: false
      });

    });

    // -----------------------------------------------------
    // 12. Report successful initialisation
    // -----------------------------------------------------

    console.log(
      "Research map initialised with " +
      markerCoordinates.length +
      " locations."
    );

  });

})();
