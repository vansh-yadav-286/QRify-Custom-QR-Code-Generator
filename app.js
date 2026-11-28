// Form controls and the two pieces of state used by the preview.
const form = document.querySelector("#generator");
const content = document.querySelector("#content");
const size = document.querySelector("#size");
const ink = document.querySelector("#ink");
const paper = document.querySelector("#paper");
const frame = document.querySelector("#frame");
const placeholder = frame.firstElementChild;
const message = document.querySelector("#status");
const entries = document.querySelector("#entries");
const clearButton = document.querySelector("#clear");
const theme = document.querySelector("#theme");
let currentImage = null;
let records = [];

function readSetting(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    message.textContent = "Browser storage is unavailable. Changes apply to this page only.";
  }
}

function applyTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  theme.setAttribute("aria-pressed", String(dark));
  theme.textContent = dark ? "☀" : "☾";
}
applyTheme(readSetting("qrify.theme") === "dark");
theme.onclick = function () {
  const dark = theme.getAttribute("aria-pressed") === "false";
  applyTheme(dark);
  saveSetting("qrify.theme", dark ? "dark" : "light");
};

function showColors() {
  ink.nextElementSibling.textContent = ink.value.toUpperCase();
  paper.nextElementSibling.textContent = paper.value.toUpperCase();
}
ink.oninput = showColors;
paper.oninput = showColors;

function imageUrl(record) {
  return "https://api.qrserver.com/v1/create-qr-code/?format=png&qzone=4"
    + "&size=" + record.size + "x" + record.size
    + "&color=" + record.ink.slice(1) + "&bgcolor=" + record.paper.slice(1)
    + "&data=" + encodeURIComponent(record.text);
}

function updateHistory() {
  saveSetting("qrify.history", JSON.stringify(records));
  renderHistory();
}

function generate(record, save) {
  const image = document.createElement("img");
  currentImage = image;
  frame.replaceChildren(placeholder);
  message.textContent = "Generating your QR code…";
  image.alt = "Generated QR code for " + record.text;
  image.onload = function () {
    // Ignore requests that finished after Reset or a newer generation.
    if (currentImage !== image) return;
    frame.replaceChildren(image);
    message.textContent = "QR code ready · " + record.size + " × " + record.size + " px";
    if (save) {
      records.unshift(record);
      updateHistory();
    }
  };
  image.onerror = function () {
    if (currentImage === image) {
      message.textContent = "Image service unavailable. Check your connection and try again.";
    }
  };
  image.src = imageUrl(record);
}

form.onsubmit = function (event) {
  event.preventDefault();
  if (!content.value.trim()) {
    content.setCustomValidity("Enter some text or a website URL.");
    content.reportValidity();
    return;
  }
  if (ink.value === paper.value) {
    message.textContent = "Choose different foreground and background colors.";
    ink.focus();
    return;
  }
  generate({text: content.value.trim(), size: size.value, ink: ink.value, paper: paper.value}, true);
};
content.oninput = function () { content.setCustomValidity(""); };
form.onreset = function () {
  currentImage = null;
  content.setCustomValidity("");
  ink.value = ink.defaultValue;
  paper.value = paper.defaultValue;
  showColors();
  frame.replaceChildren(placeholder);
  message.textContent = "Waiting for your first code";
};

function renderHistory() {
  entries.replaceChildren();
  clearButton.disabled = records.length === 0;
  if (!records.length) {
    const empty = document.createElement("p");
    empty.textContent = "Your generated codes will appear here.";
    entries.append(empty);
  }
  records.forEach(function (record, index) {
    const row = document.createElement("div");
    row.className = "entry";
    const thumbnail = document.createElement("img");
    thumbnail.alt = "";
    thumbnail.width = 52;
    thumbnail.height = 52;
    thumbnail.loading = "lazy";
    thumbnail.src = imageUrl(record);
    const label = document.createElement("span");
    label.textContent = record.text;
    const reopen = document.createElement("button");
    reopen.textContent = "Regenerate";
    reopen.onclick = function () {
      content.value = record.text;
      content.setCustomValidity("");
      size.value = record.size;
      ink.value = record.ink;
      paper.value = record.paper;
      showColors();
      generate(record, false);
      form.scrollIntoView();
    };
    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.onclick = function () {
      records.splice(index, 1);
      updateHistory();
    };
    row.append(thumbnail, label, reopen, remove);
    entries.append(row);
  });
}

clearButton.onclick = function () {
  records = [];
  updateHistory();
};
try {
  const saved = JSON.parse(readSetting("qrify.history"));
  if (Array.isArray(saved)) {
    records = saved.filter(function (item) {
      return item && typeof item.text === "string" && typeof item.ink === "string"
        && typeof item.paper === "string" && ["200", "300", "500"].includes(item.size);
    });
  }
} catch {
  records = [];
}
renderHistory();
