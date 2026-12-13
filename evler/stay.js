const form = document.querySelector("form");
const [arrival, departure, guests] = form.querySelectorAll("input,select");
const today = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Baku",
}).format(new Date());
arrival.min = today;
const nextDay = (value) =>
  new Date(Date.parse(value) + 86400000).toISOString().slice(0, 10);
departure.min = nextDay(today);
const result = document.querySelector("output");
const message = document.querySelector("textarea");
function update() {
  departure.min = nextDay(arrival.value || today);
  message.hidden = true;
  document.querySelector("#status").textContent = "";
  result.textContent = "Tarixləri seçin";
  if (!arrival.value || !departure.value || !form.checkValidity()) return;
  const nights = (departure.valueAsNumber - arrival.valueAsNumber) / 86400000;
  result.textContent =
    nights + " gecə · təxminən " + nights * Number(form.dataset.rate) + " ₼";
  const format = (value) => value.split("-").reverse().join(".");
  message.value =
    "Salam! " +
    form.dataset.name +
    " (elan №" +
    form.dataset.id +
    ") üçün " +
    format(arrival.value) +
    " – " +
    format(departure.value) +
    " tarixlərində " +
    guests.value +
    " nəfərə yer varmı? Ümumi qiyməti bildirə bilərsiniz?";
}
form.oninput = update;
form.onsubmit = async (event) => {
  event.preventDefault();
  update();
  message.hidden = false;
  try {
    await navigator.clipboard.writeText(message.value);
    document.querySelector("#status").textContent =
      "Sorğu kopyalandı. Elanı açıb ev sahibinə göndərin.";
  } catch {
    message.select();
    document.querySelector("#status").textContent =
      "Mətni kopyalayıb elandakı əlaqə vasitəsilə göndərin.";
  }
};
const images = Array.from(document.querySelectorAll("figure button"));
const hero = document.querySelector(".hero img");
images.forEach(
  (button) =>
    (button.onclick = () => {
      hero.src = button.firstElementChild.src;
      hero.alt = button.firstElementChild.alt;
      images.forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
    }),
);
