// "Show more / Show less". Works for every project automatically.
document.querySelectorAll("article").forEach((project) => {
  const text = project.querySelector(".description");
  const button = project.querySelector(".toggle");
  if (!text || !button) return;
  let open = false;

  // Only show the button if the text is longer than 5 lines
  const update = () => {
    text.classList.toggle("clamped", !open);
    button.hidden = !open && text.scrollHeight <= text.clientHeight + 1;
    button.textContent = open ? "Show less" : "Show more";
    button.setAttribute("aria-expanded", open);
  };
  button.addEventListener("click", () => { open = !open; update(); });
  new ResizeObserver(update).observe(text);
  document.fonts.ready.then(update);
});

// Hide any image that hasn't been uploaded yet
document.querySelectorAll("img").forEach((img) => {
  const hide = () => (img.style.visibility = "hidden");
  img.addEventListener("error", hide);
  if (img.complete && !img.naturalWidth) hide();
});
