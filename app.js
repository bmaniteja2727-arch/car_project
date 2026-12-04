"use strict";

const models = {
  mustang: {
    name: "2026 Ford Mustang GT Premium",
    shortName: "Ford Mustang GT",
    year: "2026",
    description: "5.0L V8 · rear-wheel drive",
    price: 50000,
    priceNote: "Estimated MSRP",
    power: 480,
    engine: "5.0L V8",
    drivetrain: "Rear-wheel drive",
    acceleration: null,
    speed: null,
    shape: "sport",
    image: "https://media.sketchfab.com/models/1592c80ca5cc4027a2a72a6fad784e1b/thumbnails/f90cffa787544077ad41522271eea04f/f76a6f261a1c455c9537bcdc8e692960.jpeg",
    imageAlt: "2024 Ford Mustang GT 3D model reference render",
    assetNote: "Artist render of a 2024 Mustang GT.",
    artist: "Legendeniuss",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    modelUrl: "https://sketchfab.com/models/1592c80ca5cc4027a2a72a6fad784e1b",
    officialUrl: "https://www.ford.com/cars/mustang/models/gt-premium-fastback/",
    configureUrl: "https://shop.ford.com/configure/mustang/2026/chooseyourpath/"
  },
  bmw: {
    name: "2025 BMW M3 Competition xDrive",
    shortName: "BMW M3 Competition",
    year: "2025",
    description: "Twin-turbo inline-six · AWD",
    price: 88600,
    priceNote: "2025 U.S. starting MSRP",
    power: 523,
    engine: "Twin-turbo inline-six",
    drivetrain: "All-wheel drive",
    acceleration: "3.4",
    speed: 155,
    shape: "touring",
    image: "https://media.sketchfab.com/models/ea3e807ff69e40fe82c5577ee9f0a2f4/thumbnails/590317ea60984139bbb4d7f355fce454/252607dd58ac401e943e4c41512d41ae.jpeg",
    imageAlt: "BMW M3 G80 low-poly 3D model reference render",
    assetNote: "Low-poly artist render of a BMW G80 M3.",
    artist: "SharkyStudios",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    modelUrl: "https://sketchfab.com/models/ea3e807ff69e40fe82c5577ee9f0a2f4",
    officialUrl: "https://www.bmwusa.com/vehicles/m-series/m3-series/bmw-m3-sedan.html",
    configureUrl: "https://www.bmwusa.com/build-your-own.html#/series/M3/sedan"
  },
  porsche: {
    name: "2025 Porsche 911 Carrera Coupe",
    shortName: "Porsche 911 Carrera Coupe",
    year: "2025",
    description: "3.0L twin-turbo flat-six · rear-wheel drive",
    price: 120100,
    priceNote: "2025 U.S. starting MSRP",
    power: 388,
    engine: "3.0L twin-turbo flat-six",
    drivetrain: "Rear-wheel drive",
    acceleration: "3.9",
    speed: 183,
    shape: "coupe",
    image: "https://media.sketchfab.com/models/7a610a63e04a4a778d53cd139c729843/thumbnails/d6c140c284894799a08343fde23c7bbd/86e9b25fa43c48b69628f2242704fbc4.jpeg",
    imageAlt: "Porsche 911 Carrera 4S Cabriolet 3D model reference render",
    assetNote: "Artist render of a 992-generation Carrera 4S Cabriolet, not this Carrera Coupe.",
    artist: "Burak Ozkan",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    modelUrl: "https://sketchfab.com/models/7a610a63e04a4a778d53cd139c729843",
    officialUrl: "https://www.porsche.com/usa/models/911/configure/",
    configureUrl: "https://configurator.porsche.com/en-US/"
  },
  tesla: {
    name: "2025 Tesla Model 3 Performance",
    shortName: "Tesla Model 3 Performance",
    year: "2025",
    description: "Dual-motor electric · all-wheel drive",
    price: 54990,
    priceNote: "2025 U.S. starting MSRP",
    power: null,
    engine: "Dual electric motor",
    drivetrain: "All-wheel drive",
    range: 296,
    acceleration: "2.9",
    speed: 163,
    shape: "electric",
    image: "https://media.sketchfab.com/models/43512c27667f412297bced6b9857a735/thumbnails/4ef48e2c26de4ec8be0c7d188d6cdf9d/a0a84414419d498aa872fddac0a37e08.jpeg",
    imageAlt: "Tesla Model 3 3D model reference render",
    assetNote: "Artist render of a Tesla Model 3; year and trim may differ.",
    artist: "Thcyrax",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    modelUrl: "https://sketchfab.com/models/43512c27667f412297bced6b9857a735",
    officialUrl: "https://www.tesla.com/model3",
    configureUrl: "https://www.tesla.com/model3/design"
  }
};

const paints = [
  { name: "Obsidian Black", color: "#30342f", price: 0 },
  { name: "Arctic White", color: "#e5e5de", price: 0 },
  { name: "Glacier Silver", color: "#929c9c", price: 850 },
  { name: "Racing Red", color: "#b43e37", price: 1250 },
  { name: "Forest Green", color: "#456851", price: 1250 },
  { name: "Ocean Blue", color: "#456a8c", price: 1250 },
  { name: "Sunset Orange", color: "#d2763f", price: 1450 },
  { name: "Champagne Gold", color: "#b19c72", price: 1750 },
  { name: "Lavender Grey", color: "#8f8794", price: 1250 },
  { name: "Graphite", color: "#53585a", price: 850 },
  { name: "Pistachio", color: "#a9b49b", price: 1250 },
  { name: "Deep Burgundy", color: "#693a42", price: 1450 }
];

const finishes = [
  { id: "metallic", name: "Metallic", description: "Subtle shimmer, timeless depth", price: 0 },
  { id: "gloss", name: "Gloss", description: "Deep shine, brilliant reflections", price: 750 },
  { id: "matte", name: "Satin matte", description: "A soft sheen with a modern edge", price: 1850 }
];

const wheelColors = [
  { name: "Gloss black", color: "#222422", price: 0 },
  { name: "Machined silver", color: "#bbc0bb", price: 0 },
  { name: "Bronze", color: "#97764f", price: 350 },
  { name: "Gunmetal", color: "#59605f", price: 0 },
  { name: "Champagne", color: "#b9a67d", price: 350 },
  { name: "White", color: "#deddd2", price: 200 }
];

const interiorColors = [
  { name: "Obsidian", color: "#383834", price: 0 },
  { name: "Cognac", color: "#9b6849", price: 1600 },
  { name: "Oyster", color: "#d1caba", price: 1400 },
  { name: "Bordeaux", color: "#623c3b", price: 1800 },
  { name: "Navy", color: "#364557", price: 1200 },
  { name: "Sage", color: "#79806a", price: 1000 }
];

const state = {
  model: "mustang",
  category: "paint",
  paint: 0,
  finish: "metallic",
  wheelStyle: "Aero 10",
  wheelColor: 3,
  spoiler: false,
  bodyKit: false,
  tintedGlass: true,
  interior: 0,
  interiorMaterial: "Nappa leather",
  sportExhaust: false,
  suspension: false
};

const canvas = document.getElementById("car-canvas");
const context = canvas.getContext("2d");
const canvasWrap = document.getElementById("canvas-wrap");
const categoryTitles = {
  paint: ["The perfect<br>shade", "EXTERIOR PAINT"],
  wheels: ["Made to<br>move", "WHEELS &amp; RIMS"],
  details: ["The finishing<br>touch", "BODY &amp; DETAILS"],
  interior: ["Your own<br>sanctuary", "INTERIOR"],
  performance: ["Feel the<br>difference", "PERFORMANCE"]
};
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let yaw = -0.54;
let pitch = 0.12;
let zoom = 1;
let dragging = false;
let lastPointer = { x: 0, y: 0 };
let animationFrame = 0;
let lastFrameTime = 0;
let toastTimeout = 0;

function money(value) {
  return "$" + value.toLocaleString("en-US");
}

function buildPrice() {
  let total = models[state.model].price;
  total += paints[state.paint].price;
  total += finishes.find((finish) => finish.id === state.finish).price;
  total += state.wheelStyle === "Turbine 5" ? 1800 : state.wheelStyle === "Classic 12" ? 1200 : 0;
  total += wheelColors[state.wheelColor].price;
  total += state.spoiler ? 950 : 0;
  total += state.bodyKit ? 2200 : 0;
  total += state.interior === 0 ? 0 : interiorColors[state.interior].price;
  total += state.interiorMaterial === "Alcantara" ? 850 : 0;
  total += state.interiorMaterial === "Two-tone" ? 1400 : 0;
  total += state.sportExhaust ? 1800 : 0;
  total += state.suspension ? 2400 : 0;
  return total;
}

function renderPrice() {
  document.getElementById("total-price").textContent = money(buildPrice());
  const model = models[state.model];
  document.getElementById("price-note").textContent = `${model.priceNote}: ${money(model.price)}`;
}

function swatchButtons(items, selected, group, extraClass) {
  return `<div class="swatch-grid ${extraClass || ""}">${items.map((item, index) => `
    <button class="swatch-button${selected === index ? " selected" : ""}" type="button" data-group="${group}" data-index="${index}" aria-label="${item.name}${item.price ? `, ${money(item.price)} extra` : ""}" title="${item.name}">
      <span class="swatch-color" style="background:${item.color}"></span>
    </button>`).join("")}</div>`;
}

function finishOptions() {
  return `<div class="finish-list">${finishes.map((finish) => `
    <button class="finish-option${state.finish === finish.id ? " selected" : ""}" type="button" data-finish="${finish.id}">
      <span class="finish-copy"><strong>${finish.name}</strong><small>${finish.description}</small></span>
      <span class="finish-price">${finish.price ? `+${money(finish.price)}` : "Included"}</span>
      <span class="finish-check"></span>
    </button>`).join("")}</div>`;
}

function toggleRows(items) {
  return `<div class="option-toggle-list">${items.map((item) => `
    <label class="option-toggle-row">
      <input class="option-checkbox" type="checkbox" data-option="${item.key}" ${state[item.key] ? "checked" : ""}>
      <span><strong>${item.name}</strong><small>${item.description}</small></span>
      <span class="toggle-price">${item.price ? `+${money(item.price)}` : "Included"}</span>
    </label>`).join("")}</div>`;
}

function categoryContent() {
  switch (state.category) {
    case "wheels":
      return `
        <section class="option-section">
          <div class="option-title-row"><span class="option-title">WHEEL DESIGN</span><span class="option-current">${state.wheelStyle}</span></div>
          <div class="finish-list">${[
            ["Aero 10", "10-spoke · lightweight alloy", 0],
            ["Turbine 5", "5-spoke · forged performance", 1800],
            ["Classic 12", "12-spoke · polished heritage", 1200]
          ].map(([name, description, price]) => `
            <button class="finish-option${state.wheelStyle === name ? " selected" : ""}" type="button" data-wheel-style="${name}">
              <span class="finish-copy"><strong>${name}</strong><small>${description}</small></span>
              <span class="finish-price">${price ? `+${money(price)}` : "Included"}</span><span class="finish-check"></span>
            </button>`).join("")}</div>
        </section>
        <section class="option-section option-compact">
          <div class="option-title-row"><span class="option-title">RIM FINISH</span><span class="option-current">${wheelColors[state.wheelColor].name}</span></div>
          ${swatchButtons(wheelColors, state.wheelColor, "wheelColor")}
        </section>
        <section class="option-section">
          <div class="option-title-row"><span class="option-title">BRAKE CALIPERS</span></div>
          <div class="finish-list">
            <button class="finish-option selected" type="button"><span class="finish-copy"><strong>Standard brake appearance</strong><small>Visual preview only</small></span><span class="finish-check"></span></button>
            <button class="finish-option" type="button" data-message="Brake upgrades are visual estimates; verify compatibility with the manufacturer."><span class="finish-copy"><strong>Performance caliper color</strong><small>Estimated visual upgrade</small></span><span class="finish-price">+$3,800 est.</span></button>
          </div>
        </section>`;
    case "details":
      return `
        <section class="option-section"><div class="option-title-row"><span class="option-title">EXTERIOR UPGRADES</span></div>
          ${toggleRows([
            { key: "spoiler", name: "Active rear spoiler", description: "Carbon-fiber deployable wing", price: 950 },
            { key: "bodyKit", name: "Sport aero package", description: "Sculpted front lip & side skirts", price: 2200 },
            { key: "tintedGlass", name: "Privacy glass", description: "UV-protective, factory tinted", price: 0 }
          ])}
        </section>
        <section class="option-section"><div class="option-title-row"><span class="option-title">PAINT FINISH</span><span class="option-current">${finishes.find((finish) => finish.id === state.finish).name}</span></div>${finishOptions()}</section>
        <section class="option-section"><div class="option-title-row"><span class="option-title">PAINT COLOR</span></div>${swatchButtons(paints, state.paint, "paint")}</section>`;
    case "interior":
      return `
        <section class="option-section"><div class="option-title-row"><span class="option-title">UPHOLSTERY COLOR</span><span class="option-current">${interiorColors[state.interior].name}</span></div>${swatchButtons(interiorColors, state.interior, "interior")}</section>
        <section class="option-section"><div class="option-title-row"><span class="option-title">SEAT MATERIAL</span></div>
          <div class="material-grid">${[
            ["Nappa leather", "Refined &amp; supple"],
            ["Alcantara", "Soft-touch suede"],
            ["Two-tone", "Contrast piping"]
          ].map(([name, description]) => `<button class="material-card${state.interiorMaterial === name ? " selected" : ""}" type="button" data-material="${name}"><span class="material-sample"></span><strong>${name}</strong><small>${description}</small></button>`).join("")}</div>
        </section>
        <section class="option-section"><div class="option-title-row"><span class="option-title">COMFORT</span></div>
          <div class="finish-list">
            <button class="finish-option selected" type="button"><span class="finish-copy"><strong>Heated seat appearance</strong><small>Visual preview only; equipment varies by trim</small></span><span class="finish-check"></span></button>
            <button class="finish-option" type="button" data-message="Interior upgrades are visual estimates; verify availability with the manufacturer."><span class="finish-copy"><strong>Cabin sound upgrade</strong><small>Estimated visual upgrade</small></span><span class="finish-price">+$1,200 est.</span></button>
          </div>
        </section>`;
    case "performance":
      return `
        <p class="option-note performance-note">Aftermarket-style options are visual estimates, not confirmed factory fitment.</p>
        <section class="option-section"><div class="option-title-row"><span class="option-title">FACTORY POWERTRAIN</span></div>
          <div class="finish-list"><div class="finish-option selected"><span class="finish-copy"><strong>${models[state.model].drivetrain}</strong><small>${models[state.model].engine} · sourced vehicle specification</small></span><span class="finish-check"></span></div></div>
        </section>
        <section class="option-section"><div class="option-title-row"><span class="option-title">PERFORMANCE UPGRADES</span></div>
          ${toggleRows([
            { key: "sportExhaust", name: "Sport exhaust appearance", description: "Visual-only upgrade; availability varies", price: 1800 },
            { key: "suspension", name: "Sport suspension appearance", description: "Visual-only ride-height change", price: 2400 }
          ])}
        </section>
        <section class="option-section"><div class="option-title-row"><span class="option-title">ENGINE</span></div>
          <div class="finish-list"><div class="finish-option selected"><span class="finish-copy"><strong>${models[state.model].engine}</strong><small>${models[state.model].power ? `${models[state.model].power} hp` : "Power output not published here"}</small></span><span class="finish-check"></span></div></div>
        </section>`;
    default:
      return `
        <section class="option-section">
          <div class="option-title-row"><span class="option-title">CHOOSE A COLOR</span><span class="option-current">${paints[state.paint].name}</span></div>
          ${swatchButtons(paints, state.paint, "paint")}
          <p class="option-note">All colors are available in your chosen finish.</p>
        </section>
        <section class="option-section">
          <div class="option-title-row"><span class="option-title">PAINT FINISH</span></div>
          ${finishOptions()}
        </section>`;
  }
}

function renderOptions() {
  const [title, eyebrow] = categoryTitles[state.category];
  document.getElementById("options-title").innerHTML = `${title}<span class="heading-dot">.</span>`;
  const eyebrowElement = document.querySelector(".options-heading .eyebrow");
  eyebrowElement.innerHTML = `<span class="eyebrow-line"></span> ${eyebrow}`;
  document.getElementById("options-content").innerHTML = categoryContent();
  document.querySelectorAll(".category-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.category === state.category);
    button.setAttribute("aria-current", button.dataset.category === state.category ? "page" : "false");
  });
  renderPrice();
}

function updateModel() {
  const model = models[state.model];
  document.getElementById("model-description").textContent = model.description;
  document.getElementById("model-year").textContent = model.year;
  document.getElementById("view-model-label").textContent = model.shortName.toUpperCase();
  const vehicleImage = document.getElementById("vehicle-image");
  vehicleImage.alt = model.imageAlt;
  vehicleImage.onerror = () => {
    document.getElementById("reference-photo").classList.add("image-unavailable");
  };
  vehicleImage.onload = () => {
    document.getElementById("reference-photo").classList.remove("image-unavailable");
  };
  vehicleImage.src = model.image;
  document.getElementById("asset-author-link").textContent = model.artist;
  document.getElementById("asset-author-link").href = model.modelUrl;
  document.getElementById("asset-model-link").href = model.modelUrl;
  document.getElementById("asset-license-link").textContent = model.license;
  document.getElementById("asset-license-link").href = model.licenseUrl;
  document.getElementById("manufacturer-link").href = model.officialUrl;
  document.getElementById("factory-config-link").href = model.configureUrl;
  const power = model.power && state.model === "mustang" && state.sportExhaust ? 486 : model.power;
  document.getElementById("spec-power").innerHTML = power ? `${power} <small>hp</small>` : `${model.range} <small>mi</small>`;
  document.getElementById("spec-power-label").textContent = power ? "MAX POWER" : "EPA RANGE";
  document.getElementById("spec-acceleration").innerHTML = model.acceleration ? `${model.acceleration} <small>sec</small>` : "—";
  document.getElementById("spec-top-speed").innerHTML = model.speed ? `${model.speed} <small>mph</small>` : "—";
  document.getElementById("spec-speed-label").textContent = "TOP SPEED";
  document.getElementById("catalog-kicker").innerHTML = `<span class="eyebrow-line"></span> REAL VEHICLE CATALOG · ${model.year}`;
  document.getElementById("reference-copy").textContent = `${model.assetNote} Customization edits appear in the 360° preview.`;
  renderPrice();
  draw();
}

function setViewerMode(mode) {
  const isPhoto = mode === "photo";
  canvasWrap.dataset.mode = mode;
  document.getElementById("photo-mode").classList.toggle("active", isPhoto);
  document.getElementById("photo-mode").setAttribute("aria-pressed", String(isPhoto));
  document.getElementById("preview-mode").classList.toggle("active", !isPhoto);
  document.getElementById("preview-mode").setAttribute("aria-pressed", String(!isPhoto));
  document.getElementById("view-label-text").textContent = isPhoto ? "VEHICLE REFERENCE" : "VISUAL EDIT PREVIEW";
  draw();
}

function showEditedPreview() {
  setViewerMode("preview");
}

function hexToRgb(hex) {
  const value = Number.parseInt(hex.slice(1), 16);
  return { r: value >> 16, g: (value >> 8) & 255, b: value & 255 };
}

function shadeColor(hex, amount) {
  const rgb = hexToRgb(hex);
  return `rgb(${Math.max(0, Math.min(255, Math.round(rgb.r * amount)))} ${Math.max(0, Math.min(255, Math.round(rgb.g * amount)))} ${Math.max(0, Math.min(255, Math.round(rgb.b * amount)))})`;
}

function rotatePoint(point) {
  const cosYaw = Math.cos(yaw);
  const sinYaw = Math.sin(yaw);
  const rotatedX = point.x * cosYaw - point.y * sinYaw;
  const rotatedY = point.x * sinYaw + point.y * cosYaw;
  const cosPitch = Math.cos(pitch);
  const sinPitch = Math.sin(pitch);
  const adjustedZ = state.suspension && point.z > .15 ? point.z - .08 : point.z;
  const depth = rotatedY * cosPitch + adjustedZ * sinPitch;
  return {
    x: rotatedX,
    y: adjustedZ * cosPitch - rotatedY * sinPitch,
    depth
  };
}

let projection = { width: 1, height: 1, scale: 1 };

function project(point) {
  const rotated = rotatePoint(point);
  return {
    x: projection.width * .5 + rotated.x * projection.scale,
    y: projection.height * .57 - (rotated.y - rotated.depth * .24) * projection.scale,
    depth: rotated.depth
  };
}

function drawPolygon(points, fill, stroke, lineWidth) {
  if (points.length < 3) return;
  context.beginPath();
  const first = project(points[0]);
  context.moveTo(first.x, first.y);
  for (let index = 1; index < points.length; index += 1) {
    const point = project(points[index]);
    context.lineTo(point.x, point.y);
  }
  context.closePath();
  context.fillStyle = fill;
  context.fill();
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = lineWidth || 1;
    context.lineJoin = "round";
    context.stroke();
  }
}

function circlePoints(x, y, z, radius, count) {
  return Array.from({ length: count }, (_, index) => {
    const angle = index * Math.PI * 2 / count;
    return { x: x + Math.cos(angle) * radius, y, z: z + Math.sin(angle) * radius };
  });
}

function drawFloor(width, height) {
  const gradient = context.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#22251f");
  gradient.addColorStop(.52, "#1a1d19");
  gradient.addColorStop(1, "#161815");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  const floorY = .04;
  context.save();
  context.globalAlpha = .12;
  context.lineWidth = 1;
  for (let x = -8; x <= 8; x += 1) {
    const a = project({ x, y: -7, z: floorY });
    const b = project({ x, y: 7, z: floorY });
    context.beginPath();
    context.moveTo(a.x, a.y);
    context.lineTo(b.x, b.y);
    context.strokeStyle = x === 0 ? "#a0ae83" : "#c4c5ba";
    context.stroke();
  }
  for (let y = -7; y <= 7; y += 1) {
    const a = project({ x: -8, y, z: floorY });
    const b = project({ x: 8, y, z: floorY });
    context.beginPath();
    context.moveTo(a.x, a.y);
    context.lineTo(b.x, b.y);
    context.strokeStyle = "#b9bbb0";
    context.stroke();
  }
  context.restore();

  const shadow = project({ x: 0, y: 0, z: .1 });
  context.save();
  context.translate(shadow.x, shadow.y + 13 * projection.scale / 120);
  context.rotate(-.07);
  context.scale(1, .32);
  const radius = 2.8 * projection.scale;
  const shadowGradient = context.createRadialGradient(0, 0, radius * .15, 0, 0, radius);
  shadowGradient.addColorStop(0, "rgba(0,0,0,.60)");
  shadowGradient.addColorStop(.65, "rgba(0,0,0,.28)");
  shadowGradient.addColorStop(1, "rgba(0,0,0,0)");
  context.fillStyle = shadowGradient;
  context.beginPath();
  context.arc(0, 0, radius, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

const sections = {
  coupe: [
    [-2.45, .68, .68], [-2.25, .92, .87], [-1.77, .98, 1.02],
    [-1.3, .99, 1.08], [-.82, .91, 1.03], [-.5, .82, 1.7],
    [.04, .81, 1.84], [.51, .8, 1.78], [.92, .94, 1.05],
    [1.42, 1, 1.15], [1.88, .91, 1.04], [2.28, .76, .9], [2.45, .62, .68]
  ],
  touring: [
    [-2.5, .72, .68], [-2.28, .95, .88], [-1.8, .99, 1.04],
    [-1.25, .99, 1.08], [-.8, .95, 1.03], [-.57, .88, 1.72],
    [0.12, .88, 1.84], [.67, .88, 1.78], [1.1, .96, 1.22],
    [1.55, .99, 1.12], [1.98, .9, 1.01], [2.3, .77, .88], [2.48, .63, .67]
  ],
  sport: [
    [-2.38, .67, .65], [-2.2, .92, .82], [-1.72, .99, .98],
    [-1.28, .99, 1.07], [-.82, .89, 1.03], [-.49, .8, 1.67],
    [.06, .78, 1.8], [.5, .78, 1.73], [.9, .92, 1.03],
    [1.36, 1, 1.16], [1.82, .9, 1.05], [2.17, .7, .84], [2.38, .56, .64]
  ],
  electric: [
    [-2.43, .71, .7], [-2.24, .93, .93], [-1.76, 1, 1.13],
    [-1.28, 1, 1.18], [-.8, .94, 1.18], [-.49, .88, 1.65],
    [.06, .87, 1.76], [.58, .86, 1.69], [1, .97, 1.23],
    [1.48, 1, 1.16], [1.89, .91, 1.06], [2.25, .77, .92], [2.44, .64, .69]
  ]
};

function sectionAt(x) {
  const points = sections[models[state.model].shape];
  for (let index = 0; index < points.length - 1; index += 1) {
    const a = points[index];
    const b = points[index + 1];
    if (x >= a[0] && x <= b[0]) {
      const t = (x - a[0]) / (b[0] - a[0]);
      return { width: a[1] + (b[1] - a[1]) * t, top: a[2] + (b[2] - a[2]) * t };
    }
  }
  const end = points[x < points[0][0] ? 0 : points.length - 1];
  return { width: end[1], top: end[2] };
}

function drawBody() {
  const stations = sections[models[state.model].shape];
  const bodyColor = paints[state.paint].color;
  const faces = [];
  const steps = 20;
  const sectionSteps = 20;
  for (let i = 0; i < stations.length - 1; i += 1) {
    const a = stations[i];
    const b = stations[i + 1];
    for (let j = 0; j < sectionSteps; j += 1) {
      const t0 = j * Math.PI * 2 / sectionSteps;
      const t1 = (j + 1) * Math.PI * 2 / sectionSteps;
      const y0a = Math.cos(t0) * a[1];
      const z0a = .43 + Math.sin(t0) * (a[2] - .43);
      const y0b = Math.cos(t0) * b[1];
      const z0b = .43 + Math.sin(t0) * (b[2] - .43);
      const y1a = Math.cos(t1) * a[1];
      const z1a = .43 + Math.sin(t1) * (a[2] - .43);
      const y1b = Math.cos(t1) * b[1];
      const z1b = .43 + Math.sin(t1) * (b[2] - .43);
      const points = [
        { x: a[0], y: y0a, z: z0a }, { x: b[0], y: y0b, z: z0b },
        { x: b[0], y: y1b, z: z1b }, { x: a[0], y: y1a, z: z1a }
      ];
      const theta = (t0 + t1) * .5;
      const side = Math.cos(theta);
      const top = Math.sin(theta);
      const longitudinal = .89 + Math.sin((i / stations.length) * Math.PI) * .15;
      const light = (.99 + Math.max(0, top) * .5 + Math.abs(side) * .13) * longitudinal;
      const gloss = state.finish === "gloss" ? 1.13 : state.finish === "matte" ? .79 : 1;
      const shade = Math.min(1.34, light * gloss);
      const depth = points.reduce((sum, point) => sum + rotatePoint(point).depth, 0) / points.length;
      faces.push({ points, depth, color: shadeColor(bodyColor, shade) });
    }
  }
  faces.sort((a, b) => a.depth - b.depth);
  for (const face of faces) drawPolygon(face.points, face.color);
  drawWindows();
  drawCarDetails();
  drawWheels();
}

function drawWindows() {
  const sides = [1, -1];
  const sideGlass = state.tintedGlass ? "rgba(19,31,33,.72)" : "rgba(57,82,88,.43)";
  const seatColor = interiorColors[state.interior].color;
  const seatShade = state.interiorMaterial === "Alcantara" ? .78 : .95;
  for (const side of sides) {
    drawPolygon([
      { x: -.37, y: side * .43, z: 1.12 }, { x: -.3, y: side * .43, z: 1.51 },
      { x: .03, y: side * .43, z: 1.48 }, { x: .1, y: side * .43, z: 1.13 }
    ], shadeColor(seatColor, seatShade), "rgba(10,12,10,.4)", .7);
    drawPolygon([
      { x: .08, y: side * .43, z: 1.13 }, { x: .12, y: side * .43, z: 1.32 },
      { x: .48, y: side * .43, z: 1.31 }, { x: .43, y: side * .43, z: 1.12 }
    ], shadeColor(seatColor, .72));
    const points = [
      { x: -.79, y: side * .83, z: 1.06 },
      { x: -.53, y: side * .77, z: 1.64 },
      { x: -.42, y: side * .74, z: 1.72 },
      { x: .15, y: side * .73, z: 1.73 },
      { x: .38, y: side * .75, z: 1.65 },
      { x: .86, y: side * .86, z: 1.08 },
      { x: .41, y: side * .89, z: 1.15 },
      { x: -.38, y: side * .89, z: 1.14 }
    ];
    drawPolygon(points, sideGlass, "rgba(191,216,214,.34)", .9);
    drawPolygon([
      { x: -.42, y: side * .76, z: 1.66 },
      { x: .13, y: side * .75, z: 1.66 },
      { x: .22, y: side * .88, z: 1.18 },
      { x: -.32, y: side * .88, z: 1.17 }
    ], "rgba(129,164,165,.16)", "rgba(206,221,216,.18)", .6);
  }
  drawPolygon([
    { x: .44, y: -.58, z: 1.77 }, { x: .44, y: .58, z: 1.77 },
    { x: .94, y: .8, z: 1.2 }, { x: .94, y: -.8, z: 1.2 }
  ], state.tintedGlass ? "rgba(30,48,50,.72)" : "rgba(86,113,116,.42)", "rgba(205,220,217,.3)", 1);
  drawPolygon([
    { x: -.84, y: -.77, z: 1.15 }, { x: -.84, y: .77, z: 1.15 },
    { x: -.56, y: .68, z: 1.64 }, { x: -.56, y: -.68, z: 1.64 }
  ], state.tintedGlass ? "rgba(23,37,38,.68)" : "rgba(82,105,106,.4)", "rgba(205,220,217,.25)", .8);
}

function drawCarDetails() {
  const near = .94;
  const paint = paints[state.paint].color;
  const lines = [
    [[-.88, near, 1.06], [-.82, near, .61]],
    [[.36, near, 1.08], [.39, near, .58]],
    [[-.72, near + .012, .68], [.75, near + .012, .69]]
  ];
  context.save();
  context.strokeStyle = "rgba(14,17,14,.62)";
  context.lineWidth = 1;
  for (const line of lines) {
    const start = project({ x: line[0][0], y: line[0][1], z: line[0][2] });
    const end = project({ x: line[1][0], y: line[1][1], z: line[1][2] });
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();
  }
  for (const x of [-2.31, 2.17]) {
    const lamp = project({ x, y: .62, z: x > 0 ? .8 : .79 });
    context.beginPath();
    context.ellipse(lamp.x, lamp.y, 13 * projection.scale / 120, 3 * projection.scale / 120, -.05, 0, Math.PI * 2);
    context.fillStyle = x > 0 ? "rgba(244,238,214,.92)" : "#a64c40";
    context.fill();
  }
  const handle = project({ x: .04, y: .952, z: .99 });
  context.beginPath();
  context.roundRect(handle.x - 6, handle.y - 1, 12, 1.6, 1);
  context.fillStyle = shadeColor(paint, 1.5);
  context.fill();

  if (state.spoiler) {
    const left = project({ x: -2.08, y: -.58, z: 1.01 });
    const right = project({ x: -2.08, y: .58, z: 1.01 });
    const middle = project({ x: -2.1, y: 0, z: 1.16 });
    context.strokeStyle = "#232623";
    context.lineWidth = Math.max(2, projection.scale / 55);
    context.beginPath();
    context.moveTo(left.x, left.y);
    context.lineTo(middle.x, middle.y);
    context.lineTo(right.x, right.y);
    context.stroke();
  }
  if (state.bodyKit) {
    for (const side of [-1, 1]) {
      drawPolygon([
        { x: -.55, y: side * .96, z: .46 }, { x: 1.12, y: side * .96, z: .47 },
        { x: .85, y: side * 1.01, z: .39 }, { x: -.5, y: side * .99, z: .39 }
      ], shadeColor(paint, .71));
    }
  }
  if (state.sportExhaust) {
    for (const y of [-.32, .32]) {
      const exhaust = project({ x: -2.42, y, z: .5 });
      context.beginPath();
      context.ellipse(exhaust.x, exhaust.y, Math.max(2, projection.scale / 35), Math.max(1.5, projection.scale / 65), 0, 0, Math.PI * 2);
      context.fillStyle = "#a9ada4";
      context.fill();
      context.strokeStyle = "#343833";
      context.lineWidth = 1;
      context.stroke();
    }
  }
  context.restore();
}

function wheelMesh(x, side, radius, zCenter, detailCount, rimColor) {
  const centerY = side * .87;
  const rings = [radius, radius * .78, radius * .69, radius * .28];
  const polygons = [];
  for (let ring = 0; ring < rings.length - 1; ring += 1) {
    for (let i = 0; i < detailCount; i += 1) {
      const a = i * Math.PI * 2 / detailCount;
      const b = (i + 1) * Math.PI * 2 / detailCount;
      const point = (angle, r, offset) => ({ x: x + Math.cos(angle) * r, y: centerY + offset, z: zCenter + Math.sin(angle) * r });
      const radialShade = (ring === 0 ? .53 : .74) + ((i % 2) * .035);
      const points = [
        point(a, rings[ring], 0), point(b, rings[ring], 0),
        point(b, rings[ring + 1], side * .025), point(a, rings[ring + 1], side * .025)
      ];
      polygons.push({
        points,
        depth: points.reduce((sum, p) => sum + rotatePoint(p).depth, 0) / 4,
        color: ring === 0 ? "#111311" : shadeColor(rimColor, radialShade)
      });
    }
  }
  polygons.sort((a, b) => a.depth - b.depth);
  for (const item of polygons) drawPolygon(item.points, item.color, ringLine(item.color), .55);
  const center = project({ x, y: centerY + side * .04, z: zCenter });
  context.beginPath();
  context.arc(center.x, center.y, Math.max(2.5, radius * projection.scale * .12), 0, Math.PI * 2);
  context.fillStyle = rimColor;
  context.fill();
  context.strokeStyle = "#151715";
  context.lineWidth = 1;
  context.stroke();

  const spokeCount = state.wheelStyle === "Turbine 5" ? 5 : state.wheelStyle === "Classic 12" ? 12 : 10;
  context.strokeStyle = shadeColor(rimColor, 1.12);
  context.lineWidth = Math.max(1, projection.scale / 95);
  for (let index = 0; index < spokeCount; index += 1) {
    const angle = index * Math.PI * 2 / spokeCount + .14;
    const from = project({ x: x + Math.cos(angle) * radius * .17, y: centerY + side * .04, z: zCenter + Math.sin(angle) * radius * .17 });
    const to = project({ x: x + Math.cos(angle) * radius * .68, y: centerY + side * .04, z: zCenter + Math.sin(angle) * radius * .68 });
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
  }
}

function ringLine() {
  return "rgba(255,255,255,.09)";
}

function drawWheels() {
  for (const x of [-1.48, 1.47]) {
    for (const side of [-1, 1]) {
      wheelMesh(x, side, .49, .57, 48, wheelColors[state.wheelColor].color);
    }
  }
}

function draw() {
  if (!canvas || !context) return;
  document.getElementById("color-caption").textContent = paints[state.paint].name.toUpperCase();
  document.getElementById("finish-caption").textContent = finishes.find((finish) => finish.id === state.finish).name.toUpperCase();
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(rect.width * dpr);
  const height = Math.round(rect.height * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  projection.width = rect.width;
  projection.height = rect.height;
  projection.scale = Math.min(rect.width / 6.1, rect.height / 3.35) * zoom;
  drawFloor(rect.width, rect.height);
  drawBody();
}

function setCategory(category, revealOptions) {
  if (!categoryTitles[category]) return;
  state.category = category;
  renderOptions();
  if (revealOptions && window.matchMedia("(max-width: 680px)").matches) {
    document.getElementById("options-panel").classList.add("mobile-open");
  }
}

function toggleOption(key, value) {
  if (!["spoiler", "bodyKit", "tintedGlass", "sportExhaust", "suspension"].includes(key)) return;
  state[key] = value;
  showEditedPreview();
  updateModel();
  renderOptions();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2300);
}

function resetBuild() {
  state.model = "mustang";
  state.category = "paint";
  state.paint = 0;
  state.finish = "metallic";
  state.wheelStyle = "Aero 10";
  state.wheelColor = 3;
  state.spoiler = false;
  state.bodyKit = false;
  state.tintedGlass = true;
  state.interior = 0;
  state.interiorMaterial = "Nappa leather";
  state.sportExhaust = false;
  state.suspension = false;
  document.getElementById("model-select").value = state.model;
  setViewerMode("photo");
  updateModel();
  renderOptions();
  draw();
  showToast("Your build has been reset.");
}

document.querySelectorAll(".category-button").forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.category, true));
});

document.getElementById("model-select").addEventListener("change", (event) => {
  if (!Object.hasOwn(models, event.target.value)) return;
  state.model = event.target.value;
  updateModel();
  renderOptions();
});

document.getElementById("photo-mode").addEventListener("click", () => setViewerMode("photo"));
document.getElementById("preview-mode").addEventListener("click", () => setViewerMode("preview"));

document.getElementById("options-content").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.group) {
    const index = Number(button.dataset.index);
    if (!Number.isInteger(index)) return;
    if (button.dataset.group === "paint" && paints[index]) state.paint = index;
    if (button.dataset.group === "wheelColor" && wheelColors[index]) state.wheelColor = index;
    if (button.dataset.group === "interior" && interiorColors[index]) state.interior = index;
    showEditedPreview();
    renderOptions();
    draw();
  } else if (button.dataset.finish) {
    state.finish = button.dataset.finish;
    showEditedPreview();
    renderOptions();
    draw();
  } else if (button.dataset.wheelStyle) {
    state.wheelStyle = button.dataset.wheelStyle;
    showEditedPreview();
    renderOptions();
    draw();
  } else if (button.dataset.material) {
    state.interiorMaterial = button.dataset.material;
    showEditedPreview();
    renderOptions();
  } else if (button.dataset.message) {
    showToast(button.dataset.message);
  }
});

document.getElementById("options-content").addEventListener("change", (event) => {
  if (event.target.matches("[data-option]")) {
    toggleOption(event.target.dataset.option, event.target.checked);
  }
});

canvas.addEventListener("pointerdown", (event) => {
  dragging = true;
  lastPointer = { x: event.clientX, y: event.clientY };
  canvas.setPointerCapture(event.pointerId);
  document.getElementById("drag-hint").classList.add("hidden");
  stopAutoRotate();
});

canvas.addEventListener("pointermove", (event) => {
  if (!dragging) return;
  const deltaX = event.clientX - lastPointer.x;
  const deltaY = event.clientY - lastPointer.y;
  yaw += deltaX * .012;
  pitch = Math.max(-.55, Math.min(.58, pitch - deltaY * .008));
  lastPointer = { x: event.clientX, y: event.clientY };
  draw();
});

function endDrag() {
  dragging = false;
}

canvas.addEventListener("pointerup", endDrag);
canvas.addEventListener("pointercancel", endDrag);
canvas.addEventListener("lostpointercapture", endDrag);

document.getElementById("reset-view").addEventListener("click", () => {
  yaw = -.54;
  pitch = .12;
  zoom = 1;
  draw();
});
document.getElementById("zoom-in").addEventListener("click", () => { zoom = Math.min(1.45, zoom + .1); draw(); });
document.getElementById("zoom-out").addEventListener("click", () => { zoom = Math.max(.72, zoom - .1); draw(); });
document.getElementById("tilt-up").addEventListener("click", () => { pitch = Math.max(-.55, pitch - .1); draw(); });
document.getElementById("tilt-down").addEventListener("click", () => { pitch = Math.min(.58, pitch + .1); draw(); });

function stopAutoRotate() {
  if (!animationFrame) return;
  window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  document.getElementById("auto-rotate").setAttribute("aria-pressed", "false");
}

function animateRotation(timestamp) {
  if (!animationFrame) return;
  if (!lastFrameTime) lastFrameTime = timestamp;
  const delta = Math.min(timestamp - lastFrameTime, 50);
  lastFrameTime = timestamp;
  yaw += delta * .00028;
  draw();
  animationFrame = window.requestAnimationFrame(animateRotation);
}

document.getElementById("auto-rotate").addEventListener("click", (event) => {
  const button = event.currentTarget;
  if (animationFrame) {
    stopAutoRotate();
    lastFrameTime = 0;
  } else {
    button.setAttribute("aria-pressed", "true");
    lastFrameTime = 0;
    animationFrame = window.requestAnimationFrame(animateRotation);
  }
});

document.getElementById("reset-build").addEventListener("click", resetBuild);
document.getElementById("build-button").addEventListener("click", () => {
  localStorage.setItem("apex-car-build", JSON.stringify({ ...state, price: buildPrice() }));
  showToast("Build saved to this browser.");
});
document.getElementById("share-build").addEventListener("click", async () => {
  const build = { ...state, price: buildPrice() };
  const url = new URL(window.location.href);
  url.searchParams.set("build", btoa(encodeURIComponent(JSON.stringify(build))));
  try {
    await navigator.clipboard.writeText(url.toString());
    showToast("Your build link has been copied.");
  } catch {
    showToast("Build saved. Copy the page address to share it.");
  }
});
document.getElementById("mobile-close").addEventListener("click", () => {
  document.getElementById("options-panel").classList.remove("mobile-open");
});
window.addEventListener("resize", draw);
window.addEventListener("load", draw);

const savedBuild = new URLSearchParams(window.location.search).get("build");
if (savedBuild) {
  try {
    const parsed = JSON.parse(decodeURIComponent(atob(savedBuild)));
    if (Object.hasOwn(models, parsed.model) && paints[parsed.paint] && finishes.some((item) => item.id === parsed.finish)) {
      Object.assign(state, {
        model: parsed.model,
        paint: parsed.paint,
        finish: parsed.finish,
        wheelStyle: ["Aero 10", "Turbine 5", "Classic 12"].includes(parsed.wheelStyle) ? parsed.wheelStyle : "Aero 10",
        wheelColor: Number.isInteger(parsed.wheelColor) && wheelColors[parsed.wheelColor] ? parsed.wheelColor : 0,
        spoiler: Boolean(parsed.spoiler),
        bodyKit: Boolean(parsed.bodyKit),
        tintedGlass: parsed.tintedGlass !== false,
        interior: Number.isInteger(parsed.interior) && interiorColors[parsed.interior] ? parsed.interior : 0,
        interiorMaterial: ["Nappa leather", "Alcantara", "Two-tone"].includes(parsed.interiorMaterial) ? parsed.interiorMaterial : "Nappa leather",
        sportExhaust: Boolean(parsed.sportExhaust),
        suspension: Boolean(parsed.suspension)
      });
      document.getElementById("model-select").value = state.model;
      updateModel();
    }
  } catch {
    showToast("We couldn't load that shared build.");
  }
}

if (reducedMotion) {
  document.getElementById("auto-rotate").setAttribute("aria-label", "Auto rotate");
}
updateModel();
renderOptions();
draw();
