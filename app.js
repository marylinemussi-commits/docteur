const pages = [...document.querySelectorAll(".page")];
const navItems = [...document.querySelectorAll(".nav-item")];
const toast = document.getElementById("toast");

const dialogBackdrop = document.getElementById("dialogBackdrop");
const dialogTitle = document.getElementById("dialogTitle");
const dialogBody = document.getElementById("dialogBody");
const dialogFooter = document.getElementById("dialogFooter");
const dialogClose = document.getElementById("dialogClose");

let toastTimeout;

function showToast(message, duration = 2800) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, duration);
}

function closeDialog() {
  dialogBackdrop.classList.add("hidden");
  dialogBody.innerHTML = "";
  dialogFooter.innerHTML = "";
}

function openDialog({ title, content, actions = [] }) {
  dialogTitle.textContent = title;
  dialogBody.innerHTML = content;
  dialogFooter.innerHTML = "";

  if (!actions.length) {
    actions.push({
      label: "Fermer",
      variant: "ghost",
      handler: closeDialog,
    });
  }

  actions.forEach((action) => {
    const btn = document.createElement("button");
    btn.className = `btn ${action.variant ?? "ghost"}`;
    btn.type = "button";
    btn.textContent = action.label;
    btn.addEventListener("click", () => {
      action.handler?.();
      if (action.closeOnClick ?? true) {
        closeDialog();
      }
    });
    dialogFooter.appendChild(btn);
  });

  dialogBackdrop.classList.remove("hidden");
}

dialogClose.addEventListener("click", closeDialog);
dialogBackdrop.addEventListener("click", (event) => {
  if (event.target === dialogBackdrop) {
    closeDialog();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dialogBackdrop.classList.contains("hidden")) {
    closeDialog();
  }
});

function setActivePage(page) {
  pages.forEach((section) => {
    section.classList.toggle("hidden", section.dataset.page !== page);
  });
  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.page === page);
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => setActivePage(item.dataset.page));
});

const state = {
  patients: [
    {
      id: "PAT-00427",
      name: "Emma Lefèvre",
      birthDate: "1985-03-16",
      lastVisit: "2025-11-04",
      status: "active",
      phone: "06 45 78 21 34",
      email: "emma.lefevre@email.fr",
      notes: "HTA stabilisée, suivi mensuel tensionnel.",
    },
    {
      id: "PAT-00512",
      name: "Mohamed Bensaïd",
      birthDate: "1974-09-03",
      lastVisit: "2025-10-28",
      status: "monitoring",
      phone: "06 24 98 65 40",
      email: "mohamed.bensaid@email.fr",
      notes: "Post-opération genou, surveillance inflammation.",
    },
    {
      id: "PAT-00589",
      name: "Chloé Nguyen",
      birthDate: "1992-06-22",
      lastVisit: "2025-11-07",
      status: "chronic",
      phone: "06 75 63 12 49",
      email: "chloe.nguyen@email.fr",
      notes: "Diabète type 1, protocole insuline ajusté en octobre.",
    },
    {
      id: "PAT-00602",
      name: "Jean-Pierre Dubois",
      birthDate: "1958-01-11",
      lastVisit: "2025-11-02",
      status: "active",
      phone: "06 53 44 82 90",
      email: "jp.dubois@email.fr",
      notes: "Insuffisance cardiaque - suivi cardiologue, adaptation traitement.",
    },
  ],
  prescriptions: [],
  medications: [
    { name: "Paracétamol 500mg", instructions: "1 cp toutes les 6h si douleur." },
    { name: "Ramipril 5mg", instructions: "1 cp matin pendant 30 jours." },
    { name: "Metformine 850mg", instructions: "1 cp matin et soir pendant repas." },
  ],
  appointments: [
    {
      id: "RDV-101",
      patient: "Emma Lefèvre",
      date: "2025-11-09T08:30",
      type: "Consultation présentielle",
      status: "Confirmé",
      room: "Cabinet 2",
    },
    {
      id: "RDV-102",
      patient: "Mohamed Bensaïd",
      date: "2025-11-09T10:00",
      type: "Téléconsultation",
      status: "En attente",
      room: "Visio sécurisée",
    },
    {
      id: "RDV-103",
      patient: "Visite de contrôle",
      date: "2025-11-09T11:30",
      type: "Consultation présentielle",
      status: "Confirmé",
      room: "Cabinet 1",
    },
  ],
  requests: [
    {
      id: "REQ-204",
      patient: "Lucas Duroy",
      reason: "Renouvellement traitement allergie",
      desired: "10 novembre · 18h00",
    },
    {
      id: "REQ-205",
      patient: "Louise Carrel",
      reason: "Consultation gastro-entérologie",
      desired: "11 novembre · 09h00",
    },
  ],
  alerts: [
    {
      label: "Emma Lefèvre",
      message: "Tension signalée élevée (157/98) via application domicile.",
      level: "warning",
    },
    {
      label: "Jérémy Roux",
      message: "Demande de renouvellement anticipé Tramadol (vérifier posologie).",
      level: "critical",
    },
    {
      label: "CNAM",
      message: "Notification : prise en charge ALD modifiée patient N. Vernier.",
      level: "info",
    },
  ],
  documents: [
    {
      id: "DOC-590",
      name: "Emma_Lefevre_ECG_2025-11-04.pdf",
      type: "ECG",
      date: "04/11/2025",
    },
    {
      id: "DOC-591",
      name: "CompteRendu_PostOp_Bensaid.pdf",
      type: "Compte rendu",
      date: "29/10/2025",
    },
    {
      id: "DOC-592",
      name: "Analyses_bio_Nguyen_2025-11-01.pdf",
      type: "Biologie",
      date: "01/11/2025",
    },
  ],
  securityLog: [
    { actor: "Assistante", action: "Consultation dossier Emma L.", at: "09/11 · 07:58" },
    { actor: "Dr. Martin", action: "Téléconsultation démarrée (Mohamed B.)", at: "08/11 · 19:42" },
    { actor: "Laboratoire", action: "Fichier imagerie déposé (Chloé N.)", at: "08/11 · 17:15" },
  ],
  compliance: [
    { label: "Sauvegarde cryptée nuit précédente", status: "OK" },
    { label: "Consentements patients à jour", status: "Action requise" },
    { label: "Traçabilité partages externes", status: "OK" },
  ],
};

const patientsTableBody = document.querySelector("#patientsTable tbody");
const searchPatientInput = document.getElementById("searchPatient");
const filterPatientSelect = document.getElementById("filterPatient");
const prescriptionPatientSelect = document.getElementById("prescriptionPatient");
const medicationList = document.getElementById("medicationList");
const previewBody = document.getElementById("previewBody");
const previewStatus = document.getElementById("previewStatus");

function formatDate(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("fr-FR");
}

function renderPatients() {
  const query = searchPatientInput.value.trim().toLowerCase();
  const statusFilter = filterPatientSelect.value;

  const filtered = state.patients.filter((patient) => {
    const matchQuery =
      !query ||
      patient.name.toLowerCase().includes(query) ||
      patient.id.toLowerCase().includes(query);
    const matchStatus = statusFilter === "all" || patient.status === statusFilter;
    return matchQuery && matchStatus;
  });

  patientsTableBody.innerHTML = filtered
    .map(
      (patient) => `
        <tr data-id="${patient.id}">
          <td>
            <strong>${patient.name}</strong>
            <div class="sub">${patient.id}</div>
          </td>
          <td>${formatDate(patient.birthDate)}</td>
          <td>${formatDate(patient.lastVisit)}</td>
          <td>
            <span class="tag ${patient.status}">
              ${patient.status === "active" ? "Suivi actif" : ""}
              ${patient.status === "monitoring" ? "Surveillance" : ""}
              ${patient.status === "chronic" ? "Pathologie chronique" : ""}
            </span>
          </td>
          <td class="actions">
            <button class="btn ghost small" data-action="open" data-id="${patient.id}">
              Dossier
            </button>
            <button class="btn primary small" data-action="prescribe" data-id="${patient.id}">
              Ordonnance
            </button>
          </td>
        </tr>
      `
    )
    .join("");

  renderPrescriptionPatients();
  updateDashboardStats();
}

function renderPrescriptionPatients() {
  prescriptionPatientSelect.innerHTML = state.patients
    .map(
      (patient) =>
        `<option value="${patient.id}">${patient.name} · ${patient.id}</option>`
    )
    .join("");
}

searchPatientInput.addEventListener("input", renderPatients);
filterPatientSelect.addEventListener("change", renderPatients);

patientsTableBody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  const patient = state.patients.find((item) => item.id === id);
  if (!patient) return;

  if (action === "open") {
    openPatientSummary(patient);
  }
  if (action === "prescribe") {
    setActivePage("prescriptions");
    prescriptionPatientSelect.value = patient.id;
    showToast(`Patient sélectionné pour l’ordonnance : ${patient.name}`);
  }
});

function openPatientSummary(patient) {
  openDialog({
    title: `Dossier patient · ${patient.name}`,
    content: `
      <p><strong>ID :</strong> ${patient.id}</p>
      <p><strong>Téléphone :</strong> ${patient.phone}</p>
      <p><strong>Email :</strong> ${patient.email}</p>
      <p><strong>Date de naissance :</strong> ${formatDate(patient.birthDate)}</p>
      <p><strong>Dernière visite :</strong> ${formatDate(patient.lastVisit)}</p>
      <p><strong>Notes :</strong><br />${patient.notes}</p>
    `,
    actions: [
      {
        label: "Télécharger le dossier",
        variant: "primary",
        handler: () =>
          showToast(`Export PDF généré pour ${patient.name} (simulation).`),
      },
      { label: "Fermer", variant: "ghost" },
    ],
  });
}

document.getElementById("addPatientBtn").addEventListener("click", () => {
  openDialog({
    title: "Nouveau patient",
    content: `
      <form id="newPatientForm">
        <label>
          Nom et prénom
          <input type="text" name="name" required />
        </label>
        <label>
          Date de naissance
          <input type="date" name="birthDate" required />
        </label>
        <label>
          Téléphone
          <input type="tel" name="phone" required />
        </label>
        <label>
          Email
          <input type="email" name="email" />
        </label>
        <label>
          Notes / antécédents
          <textarea name="notes" rows="3"></textarea>
        </label>
      </form>
    `,
    actions: [
      { label: "Annuler", variant: "ghost" },
      {
        label: "Ajouter",
        variant: "primary",
        closeOnClick: false,
        handler: () => {
          const form = document.getElementById("newPatientForm");
          if (!form.reportValidity()) return;
          const formData = new FormData(form);
          const payload = Object.fromEntries(formData.entries());
          const id = `PAT-${Math.floor(Math.random() * 900 + 1000)}`;
          state.patients.unshift({
            ...payload,
            id,
            lastVisit: "",
            status: "active",
          });
          renderPatients();
          closeDialog();
          showToast(`Patient ${payload.name} ajouté.`);
        },
      },
    ],
  });
});

document.getElementById("importPatients").addEventListener("click", () => {
  showToast("Import en cours… (fonctionnalité simulée)");
});

function renderTimeline() {
  const timeline = document.getElementById("todayTimeline");
  const events = state.appointments
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  timeline.innerHTML = events
    .map(
      (event) => `
        <li>
          <time>${new Date(event.date).toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
          })}</time>
          <strong>${event.patient}</strong>
          <span>${event.type} · ${event.room}</span>
        </li>
      `
    )
    .join("");
}

function renderAlerts() {
  const list = document.getElementById("alertsList");
  if (!state.alerts.length) {
    list.innerHTML = `<li>Aucune alerte en attente.</li>`;
    return;
  }

  list.innerHTML = state.alerts
    .map(
      (alert) => `
        <li class="alert-item ${alert.level === "critical" ? "critical" : ""}">
          <strong>${alert.label}</strong>
          <div>${alert.message}</div>
        </li>
      `
    )
    .join("");
}

document.getElementById("clearAlerts").addEventListener("click", () => {
  state.alerts = [];
  renderAlerts();
  showToast("Toutes les alertes sont marquées comme lues.");
});

function renderSchedule() {
  const schedule = document.getElementById("weekSchedule");
  schedule.innerHTML = state.appointments
    .map(
      (item) => `
        <li>
          <strong>${formatDate(item.date)} · ${new Date(item.date).toLocaleTimeString(
            "fr-FR",
            { hour: "2-digit", minute: "2-digit" }
          )}</strong>
          <div>${item.patient} — ${item.type}</div>
          <small>${item.status} · ${item.room}</small>
        </li>
      `
    )
    .join("");
}

function renderRequests() {
  const requests = document.getElementById("requestsList");
  if (!state.requests.length) {
    requests.innerHTML = "<li>Aucune demande en attente.</li>";
    return;
  }

  requests.innerHTML = state.requests
    .map(
      (req) => `
        <li data-id="${req.id}">
          <strong>${req.patient}</strong>
          <div>${req.reason}</div>
          <small>Créneau souhaité : ${req.desired}</small>
          <div class="actions">
            <button class="btn primary small" data-action="confirm">Confirmer</button>
            <button class="btn ghost small" data-action="propose">Proposer autre</button>
          </div>
        </li>
      `
    )
    .join("");
}

document.getElementById("requestsList").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = button.closest("li[data-id]");
  if (!item) return;
  const id = item.dataset.id;
  const request = state.requests.find((req) => req.id === id);
  if (!request) return;

  if (button.dataset.action === "confirm") {
    showToast(`Demande de ${request.patient} confirmée.`);
    state.requests = state.requests.filter((req) => req.id !== id);
    renderRequests();
  }
  if (button.dataset.action === "propose") {
    openDialog({
      title: `Proposer un autre créneau`,
      content: `
        <form id="proposalForm">
          <label>
            Nouveau créneau
            <input type="datetime-local" name="datetime" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="3" required>
Bonjour ${request.patient},

Je vous propose ce nouveau créneau pour votre consultation.

Dr. Martin
            </textarea>
          </label>
        </form>
      `,
      actions: [
        { label: "Annuler", variant: "ghost" },
        {
          label: "Envoyer",
          variant: "primary",
          closeOnClick: false,
          handler: () => {
            const form = document.getElementById("proposalForm");
            if (!form.reportValidity()) return;
            showToast(`Proposition envoyée à ${request.patient} (simulation).`);
            closeDialog();
          },
        },
      ],
    });
  }
});

document.getElementById("createSlotBtn").addEventListener("click", () => {
  openDialog({
    title: "Créer un créneau disponible",
    content: `
      <form id="slotForm">
        <label>
          Date et heure
          <input type="datetime-local" name="datetime" required />
        </label>
        <label>
          Type de consultation
          <select name="type" required>
            <option value="Consultation présentielle">Consultation présentielle</option>
            <option value="Téléconsultation">Téléconsultation</option>
            <option value="Suivi rapide">Suivi rapide</option>
          </select>
        </label>
        <label>
          Salle / lien
          <input type="text" name="room" placeholder="Cabinet 2" />
        </label>
      </form>
    `,
    actions: [
      { label: "Annuler", variant: "ghost" },
      {
        label: "Créer",
        variant: "primary",
        closeOnClick: false,
        handler: () => {
          const form = document.getElementById("slotForm");
          if (!form.reportValidity()) return;
          const formData = new FormData(form);
          const payload = Object.fromEntries(formData.entries());
          state.appointments.push({
            id: `RDV-${Math.floor(Math.random() * 900 + 200)}`,
            patient: "Créneau disponible",
            date: payload.datetime,
            type: payload.type,
            status: "Ouvert aux prises de rendez-vous",
            room: payload.room || "Cabinet 1",
          });
          renderSchedule();
          closeDialog();
          showToast("Créneau ajouté dans l’agenda.");
        },
      },
    ],
  });
});

document.getElementById("openAgenda").addEventListener("click", () => {
  setActivePage("appointments");
  showToast("Agenda hebdomadaire affiché.");
});

const prescriptionForm = document.getElementById("prescriptionForm");
const prescriptionReason = document.getElementById("prescriptionReason");
const prescriptionDuration = document.getElementById("prescriptionDuration");
const prescriptionNotes = document.getElementById("prescriptionNotes");

function addMedicationRow(initial = {}) {
  const row = document.createElement("div");
  row.className = "medication-row";
  row.innerHTML = `
    <input type="text" name="drug" placeholder="Médicament" value="${initial.drug ?? ""}" required />
    <input type="text" name="dosage" placeholder="Posologie" value="${initial.dosage ?? ""}" required />
    <input type="text" name="frequency" placeholder="Fréquence" value="${initial.frequency ?? ""}" required />
    <button type="button" class="remove-medication" aria-label="Supprimer">
      <span class="material-symbols-rounded">close</span>
    </button>
  `;
  medicationList.appendChild(row);
}

document.getElementById("addMedication").addEventListener("click", () => {
  addMedicationRow();
});

medicationList.addEventListener("click", (event) => {
  if (event.target.closest(".remove-medication")) {
    const rows = medicationList.querySelectorAll(".medication-row");
    if (rows.length === 1) {
      showToast("Une ordonnance doit contenir au moins un médicament.");
      return;
    }
    event.target.closest(".medication-row").remove();
  }
});

prescriptionForm.addEventListener("reset", () => {
  medicationList.innerHTML = "";
  addMedicationRow();
  previewBody.innerHTML = "";
  previewStatus.textContent = "En attente";
});

prescriptionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const patientId = prescriptionPatientSelect.value;
  const patient = state.patients.find((item) => item.id === patientId);
  if (!patient) {
    showToast("Sélectionnez un patient pour générer l’ordonnance.");
    return;
  }

  const medications = [...medicationList.querySelectorAll(".medication-row")].map(
    (row) => ({
      drug: row.querySelector('input[name="drug"]').value,
      dosage: row.querySelector('input[name="dosage"]').value,
      frequency: row.querySelector('input[name="frequency"]').value,
    })
  );

  const prescription = {
    patientId: patient.id,
    patientName: patient.name,
    reason: prescriptionReason.value,
    duration: prescriptionDuration.value,
    medications,
    notes: prescriptionNotes.value,
    createdAt: new Date().toISOString(),
  };

  state.prescriptions.unshift(prescription);
  renderPreview(prescription);
  showToast("Ordonnance générée.");
});

function renderPreview(prescription) {
  previewStatus.textContent = "Générée";
  previewBody.innerHTML = `
    <section>
      <h4>Patient</h4>
      <p><strong>${prescription.patientName}</strong><br />ID : ${
    prescription.patientId
  }</p>
    </section>
    <section>
      <h4>Motif</h4>
      <p>${prescription.reason || "—"}</p>
      <p><strong>Durée :</strong> ${prescription.duration || "À préciser"}</p>
    </section>
    <section>
      <h4>Médicaments prescrits</h4>
      <ul>
        ${prescription.medications
          .map(
            (med) =>
              `<li><strong>${med.drug}</strong><br />${med.dosage} — ${med.frequency}</li>`
          )
          .join("")}
      </ul>
    </section>
    <section>
      <h4>Notes au patient</h4>
      <p>${prescription.notes || "—"}</p>
    </section>
  `;
}

document.getElementById("sendEprescription").addEventListener("click", () => {
  if (!state.prescriptions.length) {
    showToast("Générez d’abord une ordonnance.");
    return;
  }
  const last = state.prescriptions[0];
  showToast(`Ordonnance envoyée à ${last.patientName} (simulation).`);
});

document.getElementById("printPrescription").addEventListener("click", () => {
  if (!state.prescriptions.length) {
    showToast("Aucune ordonnance à imprimer.");
    return;
  }
  showToast("Impression lancée (simulation).");
});

document.getElementById("loadTemplate").addEventListener("click", () => {
  const templates = state.medications
    .map(
      (item, index) => `
        <label class="template-option">
          <input type="radio" name="template" value="${index}" />
          <div>
            <strong>${item.name}</strong>
            <div>${item.instructions}</div>
          </div>
        </label>
      `
    )
    .join("");

  openDialog({
    title: "Modèles rapides",
    content: `
      <form id="templateForm" class="template-list">
        ${templates}
      </form>
    `,
    actions: [
      { label: "Fermer", variant: "ghost" },
      {
        label: "Appliquer",
        variant: "primary",
        closeOnClick: false,
        handler: () => {
          const selected = document.querySelector('input[name="template"]:checked');
          if (!selected) {
            showToast("Sélectionnez un modèle.");
            return;
          }
          const template = state.medications[selected.value];
          medicationList.innerHTML = "";
          addMedicationRow({
            drug: template.name,
            dosage: template.instructions,
            frequency: "",
          });
          closeDialog();
          showToast("Modèle appliqué.");
        },
      },
    ],
  });
});

document.getElementById("uploadDocument").addEventListener("click", () => {
  openDialog({
    title: "Ajouter un document",
    content: `
      <form id="documentForm">
        <label>
          Titre du document
          <input type="text" name="name" placeholder="Compte rendu consultation" required />
        </label>
        <label>
          Type
          <select name="type" required>
            <option value="Compte rendu">Compte rendu</option>
            <option value="Imagerie">Imagerie</option>
            <option value="Biologie">Biologie</option>
            <option value="Lettre d'adressage">Lettre d'adressage</option>
          </select>
        </label>
      </form>
    `,
    actions: [
      { label: "Annuler", variant: "ghost" },
      {
        label: "Téléverser",
        variant: "primary",
        closeOnClick: false,
        handler: () => {
          const form = document.getElementById("documentForm");
          if (!form.reportValidity()) return;
          const formData = new FormData(form);
          const payload = Object.fromEntries(formData.entries());
          state.documents.unshift({
            id: `DOC-${Math.floor(Math.random() * 900 + 600)}`,
            name: `${payload.name.replace(/\s+/g, "_")}.pdf`,
            type: payload.type,
            date: new Date().toLocaleDateString("fr-FR"),
          });
          renderDocuments();
          closeDialog();
          showToast("Document ajouté (simulation).");
        },
      },
    ],
  });
});

function renderDocuments() {
  const list = document.getElementById("documentsList");
  list.innerHTML = state.documents
    .map(
      (doc) => `
        <li>
          <strong>${doc.name}</strong>
          <div>${doc.type}</div>
          <small>Ajouté le ${doc.date}</small>
        </li>
      `
    )
    .join("");
}

document.getElementById("createShareLink").addEventListener("click", () => {
  const link = `https://secure.serenitycare.fr/share/${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  openDialog({
    title: "Lien de partage sécurisé",
    content: `
      <p>Ce lien expire dans 72h et nécessite une authentification double facteur.</p>
      <code>${link}</code>
    `,
  });
});

document.getElementById("syncCloud").addEventListener("click", () => {
  showToast("Sauvegarde cloud en cours… OK (simulation).");
});

document.getElementById("newConsultBtn").addEventListener("click", () => {
  openDialog({
    title: "Nouvelle consultation",
    content: `
      <form id="consultForm">
        <label>
          Patient
          <select name="patient" required>
            ${state.patients
              .map((patient) => `<option value="${patient.id}">${patient.name}</option>`)
              .join("")}
          </select>
        </label>
        <label>
          Type
          <select name="type">
            <option>Consultation présentielle</option>
            <option>Téléconsultation</option>
            <option>Visite à domicile</option>
          </select>
        </label>
        <label>
          Observations
          <textarea name="notes" rows="3"></textarea>
        </label>
      </form>
    `,
    actions: [
      { label: "Fermer", variant: "ghost" },
      {
        label: "Enregistrer",
        variant: "primary",
        closeOnClick: false,
        handler: () => {
          const form = document.getElementById("consultForm");
          if (!form.reportValidity()) return;
          showToast("Consultation ajoutée à votre agenda (simulation).");
          closeDialog();
        },
      },
    ],
  });
});

document.getElementById("startTeleconsult").addEventListener("click", () => {
  showToast("Téléconsultation sécurisée en cours de lancement…");
});

const micButton = document.getElementById("toggleMic");
const camButton = document.getElementById("toggleCam");

micButton.addEventListener("click", () => {
  const active = micButton.dataset.active === "true";
  micButton.dataset.active = String(!active);
  micButton.querySelector(".material-symbols-rounded").textContent = active ? "mic_off" : "mic";
  showToast(active ? "Micro coupé." : "Micro activé.");
});

camButton.addEventListener("click", () => {
  const active = camButton.dataset.active === "true";
  camButton.dataset.active = String(!active);
  camButton
    .querySelector(".material-symbols-rounded")
    .textContent = active ? "videocam_off" : "videocam";
  showToast(active ? "Caméra coupée." : "Caméra activée.");
});

document.getElementById("endCall").addEventListener("click", () => {
  showToast("Téléconsultation terminée.");
});

document.getElementById("saveTelemedNotes").addEventListener("click", () => {
  const notes = document.getElementById("telemedNotes").value.trim();
  if (!notes) {
    showToast("Ajoutez du contenu avant d’enregistrer.");
    return;
  }
  showToast("Notes sauvegardées dans le dossier patient (simulation).");
  document.getElementById("telemedNotes").value = "";
});

document.getElementById("runAudit").addEventListener("click", () => {
  showToast("Audit RGPD lancé… conformité 98% (simulation).");
});

function renderSecurity() {
  const log = document.getElementById("securityLog");
  log.innerHTML = state.securityLog
    .map(
      (entry) => `
        <li>
          <strong>${entry.actor}</strong>
          <div>${entry.action}</div>
          <small>${entry.at}</small>
        </li>
      `
    )
    .join("");

  const checks = document.getElementById("complianceChecks");
  checks.innerHTML = state.compliance
    .map(
      (item) => `
        <li>
          <strong>${item.label}</strong>
          <div>${item.status}</div>
        </li>
      `
    )
    .join("");
}

function updateDashboardStats() {
  document.getElementById("statConsultations").textContent = state.appointments.length;
  document.getElementById("statPrescriptions").textContent = state.prescriptions.length;
  document.getElementById("statMessages").textContent = 4 + state.requests.length;
}

const todayAlerts = document.getElementById("alertsList");
const telemedNotes = document.getElementById("telemedNotes");
if (telemedNotes) {
  telemedNotes.value = "";
}

function initializePrescriptionForm() {
  medicationList.innerHTML = "";
  addMedicationRow();
}

renderPatients();
renderTimeline();
renderAlerts();
renderSchedule();
renderRequests();
renderDocuments();
renderSecurity();
initializePrescriptionForm();
updateDashboardStats();

