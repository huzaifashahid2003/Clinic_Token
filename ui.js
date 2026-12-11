const CLINIC_STORAGE_KEY = "clinicTokenData";

function loadClinicData() {
  try {
    const saved = localStorage.getItem(CLINIC_STORAGE_KEY);
    if (!saved) {
      return { limit: 20, tokens: [] };
    }

    const data = JSON.parse(saved);
    if (!data || !Array.isArray(data.tokens)) {
      return { limit: 20, tokens: [] };
    }

    return { limit: 20, tokens: data.tokens };
  } catch (error) {
    return { limit: 20, tokens: [] };
  }
}

function saveClinicData(clinic) {
  const tokens = clinic.getTokens();
  const nextTokenNumber = tokens.reduce(function (highest, item) {
    return Number.isInteger(item.token) && item.token >= highest
      ? item.token + 1
      : highest;
  }, 1);

  localStorage.setItem(CLINIC_STORAGE_KEY, JSON.stringify({
    tokens: tokens,
    nextTokenNumber: nextTokenNumber
  }));
}

const clinicData = loadClinicData();
const clinic = createClinic(clinicData);

const bookingForm = document.getElementById("booking-form");
const cancelForm = document.getElementById("cancel-form");
const callNextButton = document.getElementById("call-next");
const messageElement = document.getElementById("message");
const tokenList = document.getElementById("token-list");
const patientSearch = document.getElementById("patient-search");
const searchStatus = document.getElementById("search-status");
const queueStatus = document.getElementById("queue-status");

function showMessage(text, isError) {
  messageElement.textContent = text;
  messageElement.className = isError ? "error" : "success";
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderTokens() {
  const allTokens = clinic.getTokens();
  const matchingTokens = clinic.searchTokens(patientSearch.value);
  tokenList.innerHTML = matchingTokens.map(function (item) {
    return "<tr>" +
      "<td>" + escapeHtml(item.token) + "</td>" +
      "<td>" + escapeHtml(item.name) + "</td>" +
      "<td>" + escapeHtml(item.phone) + "</td>" +
      "<td>" + escapeHtml(item.status) + "</td>" +
      "</tr>";
  }).join("");

  const waitingCount = allTokens.filter(function (item) {
    return item.status === "waiting";
  }).length;
  queueStatus.textContent = waitingCount
    ? waitingCount + " patient(s) waiting."
    : "No patients are waiting.";
  searchStatus.textContent = matchingTokens.length
    ? (patientSearch.value.trim()
      ? matchingTokens.length + " matching token(s)."
      : "Showing all tokens.")
    : "No matching tokens.";
}

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("patient-name").value;
  const phone = document.getElementById("patient-phone").value;
  const result = clinic.book({ name: name, phone: phone });

  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveClinicData(clinic);
  renderTokens();
  bookingForm.reset();
  showMessage("Token " + result.token + " booked successfully.", false);
});

cancelForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const tokenValue = document.getElementById("cancel-token").value;
  const tokenNumber = Number(tokenValue);
  const result = clinic.cancel(tokenNumber);

  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveClinicData(clinic);
  renderTokens();
  cancelForm.reset();
  showMessage("Token " + tokenNumber + " cancelled successfully.", false);
});

callNextButton.addEventListener("click", function () {
  const result = clinic.callNext();

  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveClinicData(clinic);
  renderTokens();
  showMessage("Calling token " + result.token + ".", false);
});

patientSearch.addEventListener("input", renderTokens);

renderTokens();
