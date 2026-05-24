const menuButton = document.querySelector('#menuButton');
const navMenu = document.querySelector('#navMenu');
const specialty = document.querySelector('#specialty');
const doctor = document.querySelector('#doctor');
const date = document.querySelector('#date');
const summarySpecialty = document.querySelector('#summarySpecialty');
const summaryDoctor = document.querySelector('#summaryDoctor');
const summaryDate = document.querySelector('#summaryDate');
const summaryTime = document.querySelector('#summaryTime');
const toast = document.querySelector('#toast');

const today = new Date();
today.setDate(today.getDate() + 3);
date.valueAsDate = today;
summaryDate.textContent = today.toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' });

menuButton?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

function refreshSummary(){
  summarySpecialty.textContent = specialty.value;
  summaryDoctor.textContent = doctor.value;
  if(date.value){
    const parsed = new Date(date.value + 'T12:00:00');
    summaryDate.textContent = parsed.toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}
[specialty, doctor, date].forEach(control => control.addEventListener('change', refreshSummary));

document.querySelectorAll('.time').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.time').forEach(item => item.classList.remove('active'));
    btn.classList.add('active');
    summaryTime.textContent = btn.dataset.time;
  });
});

document.querySelector('#confirmBtn')?.addEventListener('click', () => {
  refreshSummary();
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
});
// Accesos rápidos del panel derecho
const quickActions = document.querySelectorAll(".quick-action[data-target]");

quickActions.forEach((button) => {
  button.addEventListener("click", () => {
    const targetSelector = button.getAttribute("data-target");
    const targetSection = document.querySelector(targetSelector);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});/* =========================================
   Buscador y filtros del panel administrativo
========================================= */

const appointmentSearch = document.querySelector("#appointmentSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const appointmentRows = document.querySelectorAll("tr[data-status]");

function filterAppointments() {
  const searchText = appointmentSearch ? appointmentSearch.value.toLowerCase().trim() : "";
  const activeFilterButton = document.querySelector(".filter-btn.active");
  const activeFilter = activeFilterButton ? activeFilterButton.dataset.filter : "todas";

  let visibleRows = 0;

  appointmentRows.forEach((row) => {
    const rowText = row.textContent.toLowerCase();
    const rowStatus = row.dataset.status;

    const matchesSearch = rowText.includes(searchText);
    const matchesFilter = activeFilter === "todas" || rowStatus === activeFilter;

    if (matchesSearch && matchesFilter) {
      row.style.display = "";
      visibleRows++;
    } else {
      row.style.display = "none";
    }
  });

  showNoResultsMessage(visibleRows);
}

function showNoResultsMessage(visibleRows) {
  const tableBody = document.querySelector("tbody");

  if (!tableBody) return;

  let noResultsRow = document.querySelector(".no-results-row");

  if (visibleRows === 0) {
    if (!noResultsRow) {
      noResultsRow = document.createElement("tr");
      noResultsRow.classList.add("no-results-row");

      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.textContent = "No se encontraron citas con los filtros seleccionados.";

      noResultsRow.appendChild(cell);
      tableBody.appendChild(noResultsRow);
    }
  } else if (noResultsRow) {
    noResultsRow.remove();
  }
}

if (appointmentSearch) {
  appointmentSearch.addEventListener("input", filterAppointments);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    filterAppointments();
  });
});