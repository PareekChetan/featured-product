"use strict";

// Hardcoded stock: units available for each colour and size.
const COLORS = {
  terracotta: { label: "Terracotta", stock: { S: 4, M: 2, L: 0, XL: 5 } },
  sage:       { label: "Sage",       stock: { S: 0, M: 6, L: 3, XL: 0 } },
  indigo:     { label: "Indigo",     stock: { S: 3, M: 0, L: 5, XL: 1 } },
};
const SIZES = ["S", "M", "L", "XL"];

const state = { color: "terracotta", size: null, cart: {} };
const $ = (id) => document.getElementById(id);

const cartKey = () => `${state.color}-${state.size}`;
const unitsLeft = (color, size) => COLORS[color].stock[size] - (state.cart[`${color}-${size}`] || 0);

function createOption(name, value, content) {
  const label = document.createElement("label");
  label.className = "option";
  const input = document.createElement("input");
  input.type = "radio";
  input.name = name;
  input.value = value;
  label.append(input, content);
  return label;
}

function buildOptions() {
  for (const [key, { label }] of Object.entries(COLORS)) {
    const swatch = document.createElement("span");
    swatch.className = `swatch-${key}`;
    swatch.title = label;
    const option = createOption("color", key, swatch);
    option.querySelector("input").setAttribute("aria-label", label);
    $("color-options").append(option);
  }
  for (const size of SIZES) {
    const box = document.createElement("span");
    box.append(size, document.createElement("small"));
    $("size-options").append(createOption("size", size, box));
  }
}

// Draws the whole selector from the current state.
function render() {
  const { color, size } = state;
  const { label } = COLORS[color];

  $("product-image").src = `dress-${color}.svg`;
  $("product-image").alt = `Linen wrap dress in ${label}`;
  $("color-name").textContent = label;

  for (const input of document.querySelectorAll('input[name="color"]')) {
    input.checked = input.value === color;
    // Fade colours that do not have the selected size.
    input.parentElement.classList.toggle("unavailable", size !== null && input.value !== color && unitsLeft(input.value, size) === 0);
  }

  for (const input of document.querySelectorAll('input[name="size"]')) {
    const left = unitsLeft(color, input.value);
    input.checked = input.value === size;
    input.parentElement.classList.toggle("unavailable", left === 0);
    input.parentElement.querySelector("small").textContent = left > 0 ? "In stock" : "Sold out";
  }

  const button = $("add-button");
  const status = $("stock-status");
  if (size === null) {
    button.disabled = true;
    button.textContent = "Select a size";
    status.textContent = "";
    return;
  }

  const left = unitsLeft(color, size);
  button.disabled = left === 0;
  button.textContent = left === 0 ? "Out of stock" : "Add to Cart";
  if (left > 0) {
    status.textContent = `${label}, size ${size}: ${left} left`;
  } else {
    const others = Object.keys(COLORS).filter((key) => unitsLeft(key, size) > 0).map((key) => COLORS[key].label);
    status.textContent = `${label}, size ${size} is out of stock.` +
      (others.length ? ` Size ${size} is available in ${others.join(" and ")}.` : "");
  }
}

function addToCart(event) {
  event.preventDefault();
  if (state.size === null || unitsLeft(state.color, state.size) === 0) return;
  state.cart[cartKey()] = (state.cart[cartKey()] || 0) + 1;
  $("cart-count").textContent = Object.values(state.cart).reduce((total, n) => total + n, 0);
  $("cart-message").textContent = `Added ${COLORS[state.color].label}, size ${state.size} to your cart.`;
  render();
}

function setUpCarousel() {
  const list = $("related-list");
  const prev = $("prev-button");
  const next = $("next-button");
  const step = () => list.querySelector(".card").offsetWidth + 16; // card width plus gap
  const update = () => {
    prev.disabled = list.scrollLeft <= 1;
    next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
  };
  prev.addEventListener("click", () => list.scrollBy({ left: -step(), behavior: "smooth" }));
  next.addEventListener("click", () => list.scrollBy({ left: step(), behavior: "smooth" }));
  list.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

buildOptions();
$("product-form").addEventListener("change", (event) => {
  state[event.target.name] = event.target.value;
  $("cart-message").textContent = "";
  render();
});
$("product-form").addEventListener("submit", addToCart);
render();
setUpCarousel();
