const form = document.querySelector("#order-form");
const cake = document.querySelector("#cake");
const portions = document.querySelector("#portions");
const pickup = document.querySelector("#pickup");
const prepareButton = document.querySelector("#prepare");
const summary = document.querySelector("#summary");
const summaryText = document.querySelector("#summary-text");
const status = document.querySelector("#status");
const formatDate = new Intl.DateTimeFormat("es-ES", { dateStyle: "long" });

function firstPickupDate() {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  while (date.getDay() === 0 || date.getDay() === 1) {
    date.setDate(date.getDate() + 1);
  }
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function resetSummary() {
  summary.hidden = true;
  status.textContent = "";
  pickup.setCustomValidity("");
}

pickup.min = firstPickupDate();
prepareButton.type = "submit";
prepareButton.disabled = false;

form.addEventListener("input", resetSummary);

for (const link of document.querySelectorAll("[data-cake]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    cake.value = link.dataset.cake;
    resetSummary();
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  pickup.min = firstPickupDate();
  if (!form.reportValidity()) return;

  const [year, month, day] = pickup.value.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);
  if (date.getDay() === 0 || date.getDay() === 1) {
    pickup.setCustomValidity("Elige un día de martes a sábado.");
    pickup.reportValidity();
    return;
  }

  summaryText.value = [
    "Encargo de ejemplo · Miga de Limón",
    `Tarta: ${cake.value}`,
    `Raciones: ${portions.value}`,
    `Recogida: ${formatDate.format(date)}, de 10:00 a 14:00`,
  ].join("\n");
  summary.hidden = false;
  status.textContent = "Resumen preparado. Puedes copiarlo.";
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(summaryText.value);
    status.textContent = "Resumen copiado.";
  } catch {
    summaryText.focus();
    summaryText.select();
    status.textContent = "Texto seleccionado. Usa la opción Copiar del navegador.";
  }
});
