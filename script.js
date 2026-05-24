const donationForm = document.getElementById("donationForm");
const deliverySelect = document.getElementById("deliveryType");

const addressSection = document.getElementById("addressFields");

const confirmationSection = document.getElementById("confirmation");
const confirmationData = document.getElementById("confirmationData");

const officeZip = "12345";

const officeAddress =
  "Kleiderbrücke e.V., Musterstraße 1, 12345 Musterstadt";


// Abholfelder ein- und ausblenden
deliverySelect.addEventListener("change", () => {

  if (deliverySelect.value === "Abholung") {
    addressSection.classList.remove("d-none");
  } else {
    addressSection.classList.add("d-none");
  }

});


// Formular absenden
donationForm.addEventListener("submit", (event) => {

  event.preventDefault();

  const deliveryType = deliverySelect.value;

  const clothingType =
    document.getElementById("clothingType").value;

  const crisisArea =
    document.getElementById("crisisArea").value;


  // Datum und Uhrzeit erzeugen
  const currentDate = new Date();

  const formattedDate =
    currentDate.toLocaleDateString("de-DE");

  const formattedTime =
    currentDate.toLocaleTimeString("de-DE", {
      hour: "2-digit",
      minute: "2-digit"
    });

  let donationLocation = officeAddress;


  // Prüfung bei Abholung
  if (deliveryType === "Abholung") {

    const name =
      document.getElementById("name").value.trim();

    const street =
      document.getElementById("street").value.trim();

    const houseNumber =
      document.getElementById("houseNumber").value.trim();

    const zipCode =
      document.getElementById("zipCode").value.trim();

    const city =
      document.getElementById("city").value.trim();


    // Einfache Validierung
    if (
      name === "" ||
      street === "" ||
      houseNumber === "" ||
      zipCode === "" ||
      city === ""
    ) {

      alert("Bitte füllen Sie alle Felder der Abholadresse aus.");
      return;
    }


    // Prüfung der Postleitzahl
    if (zipCode.slice(0, 2) !== officeZip.slice(0, 2)) {

      alert(
        "Eine Abholung ist aktuell nur im näheren Umkreis der Geschäftsstelle möglich."
      );

      return;
    }


    donationLocation =
      `${street} ${houseNumber}, ${zipCode} ${city}`;
  }


  // Bestätigungsdaten anzeigen
  confirmationData.innerHTML = `
    <div class="confirmation-entry">
      <strong>Übergabeart:</strong>
      <span>${deliveryType}</span>
    </div>

    <div class="confirmation-entry">
      <strong>Kleidungsart:</strong>
      <span>${clothingType}</span>
    </div>

    <div class="confirmation-entry">
      <strong>Krisengebiet:</strong>
      <span>${crisisArea}</span>
    </div>

    <div class="confirmation-entry">
      <strong>Datum:</strong>
      <span>${formattedDate}</span>
    </div>

    <div class="confirmation-entry">
      <strong>Uhrzeit:</strong>
      <span>${formattedTime}</span>
    </div>

    <div class="confirmation-entry">
      <strong>Ort:</strong>
      <span>${donationLocation}</span>
    </div>
  `;


  // Bestätigungsbereich sichtbar machen
  confirmationSection.classList.remove("d-none");


  // Formular zurücksetzen
  donationForm.reset();

  addressSection.classList.add("d-none");


  // Smooth Scroll zur Bestätigung
  confirmationSection.scrollIntoView({
    behavior: "smooth"
  });

});
