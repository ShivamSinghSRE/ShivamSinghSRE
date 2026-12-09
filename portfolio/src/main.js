import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./styles.css";

const root = document.documentElement;

function explicitTheme() {
  return root.getAttribute("data-theme");
}

function systemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function currentTheme() {
  return explicitTheme() || systemTheme();
}

const themeButton = document.querySelector("#theme-toggle");

function paintThemeButton(theme) {
  const next = theme === "dark" ? "light" : "dark";
  themeButton.textContent = next === "dark" ? "Dark" : "Light";
  themeButton.setAttribute(
    "aria-label",
    next === "dark" ? "Switch to dark theme" : "Switch to light theme",
  );
  themeButton.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
}

paintThemeButton(currentTheme());

themeButton.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* private mode */
  }
  paintThemeButton(next);
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (!explicitTheme()) paintThemeButton(currentTheme());
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const domain = button.dataset.filter;
    document.querySelectorAll("[data-domain]").forEach((section) => {
      section.hidden = domain !== "all" && section.dataset.domain !== domain;
    });
    document.querySelectorAll("[data-filter]").forEach((candidate) => {
      candidate.setAttribute("aria-pressed", candidate === button ? "true" : "false");
    });
  });
});

const nodes = [...document.querySelectorAll(".node")];
const panels = [...document.querySelectorAll(".panel")];

function selectLayer(id) {
  nodes.forEach((node) => {
    const on = node.dataset.layer === id;
    node.classList.toggle("is-active", on);
    node.setAttribute("aria-expanded", on ? "true" : "false");
  });
  panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `layer-${id}`);
  });
}

nodes.forEach((node) => {
  node.addEventListener("click", () => selectLayer(node.dataset.layer));
});
