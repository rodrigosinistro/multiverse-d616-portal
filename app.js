"use strict";

const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function closeMenu() {
  navigation.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}

toggle.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    toggle.focus();
  }
});

window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

const manifest = document.querySelector("#manifest");
const copy = document.querySelector("#copy-manifest");
const status = document.querySelector("#copy-status");

copy.addEventListener("click", async () => {
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(manifest.value);
    status.textContent = "Manifest copiado!";
  } catch {
    manifest.focus();
    manifest.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch {}
    status.textContent = copied ? "Manifest copiado!" : "Link selecionado. Use Ctrl+C para copiar.";
  }
});

manifest.addEventListener("focus", () => manifest.select());
