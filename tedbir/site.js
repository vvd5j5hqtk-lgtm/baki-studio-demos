const form = document.querySelector("form");
const dates = form.querySelectorAll("[type=date]");
const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Baku" }).format(
  new Date(),
);
for (const date of dates) date.min = day;
if (dates.length === 2)
  dates[0].oninput = () => {
    dates[1].min = dates[0].value || day;
  };
const gallery = Array.from(document.querySelectorAll(".tile img"));
const hero = document.querySelector("figure img");
let current = 0;
document.querySelectorAll(".tools button").forEach(
  (button) =>
    (button.onclick = () => {
      current =
        (current + Number(button.value) + gallery.length) % gallery.length;
      hero.src = gallery[current].src;
      hero.alt = gallery[current].alt;
    }),
);
const modal = document.querySelector("dialog");
const selection = form.querySelector("select");
modal.querySelector(".close").onclick = () => modal.close();
gallery.forEach((img, i) => {
  selection.add(new Option(img.alt, i + 1));
  img.parentElement.onclick = () => {
    const large = modal.querySelector("img");
    large.src = img.src;
    large.alt = img.alt;
    modal.showModal();
    modal.querySelector(".choose").onclick = () => {
      selection.selectedIndex = i + 1;
      modal.close();
      location.hash = "sorgu";
      selection.focus();
    };
  };
});
form.onsubmit = (event) => {
  event.preventDefault();
  const lines = [
    "Salam! " + form.dataset.service + " barədə məlumat almaq istəyirəm.",
  ];
  if (selection.selectedIndex)
    lines.push("Seçim — " + gallery[selection.selectedIndex - 1].src);
  for (const [key, value] of new FormData(form))
    if (value.trim()) lines.push(key + " — " + value.trim());
  window.open(
    "https://wa.me/" +
      form.dataset.phone +
      "?text=" +
      encodeURIComponent(lines.join("\n")),
    "_blank",
    "noopener",
  );
};
