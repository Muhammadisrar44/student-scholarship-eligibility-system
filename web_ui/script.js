"use strict";

const POLICY = {
  minMarks: 80,
  fullScholarshipMarks: 90,
  minAttendance: 85,
  maxIncome: 50000
};

const RULE_DETAILS = {
  marks: {
    title: "Academic Marks Requirement",
    metric: "Minimum 80% Required",
    desc: "Applicants must score at least 80% to qualify. Scores of 90% or above receive a Full Scholarship; 80%–89.99% receive a Partial Scholarship."
  },
  attendance: {
    title: "Class Attendance Requirement",
    metric: "Minimum 85% Required",
    desc: "Consistent class participation is mandatory. Any applicant with attendance strictly below 85% is marked ineligible."
  },
  income: {
    title: "Monthly Family Income Limit",
    metric: "Rs. 50,000 or Less",
    desc: "Need-based financial aid requires total monthly household income to be Rs. 50,000 or lower."
  }
};

const PRESETS = {
  full: { name: "Muhammad Israr", marks: 93.5, attendance: 94, income: 36000 },
  partial: { name: "Hamza Tariq", marks: 84, attendance: 88, income: 47500 },
  ineligible: { name: "Bilal Arshad", marks: 76, attendance: 81, income: 62000 }
};

const form = document.getElementById("scholarshipForm");
const studentNameInput = document.getElementById("studentName");
const marksInput = document.getElementById("marks");
const attendanceInput = document.getElementById("attendance");
const incomeInput = document.getElementById("income");
const resetBtn = document.getElementById("resetBtn");
const printBtn = document.getElementById("printBtn");
const downloadSlipBtn = document.getElementById("downloadSlipBtn");

const rulesWidget = document.getElementById("rulesWidget");
const rulePopover = document.getElementById("rulePopover");
const popoverTitle = document.getElementById("popoverTitle");
const popoverMetric = document.getElementById("popoverMetric");
const popoverDesc = document.getElementById("popoverDesc");
const closePopoverBtn = document.getElementById("closePopoverBtn");

const emptyState = document.getElementById("emptyState");
const reportCard = document.getElementById("reportCard");
const statusBanner = document.getElementById("statusBanner");
const statusTag = document.getElementById("statusTag");
const awardTitle = document.getElementById("awardTitle");
const awardSub = document.getElementById("awardSub");
const reportName = document.getElementById("reportName");
const reportMarks = document.getElementById("reportMarks");
const reportAttendance = document.getElementById("reportAttendance");
const reportIncome = document.getElementById("reportIncome");
const marksBox = document.getElementById("marksBox");
const attendanceBox = document.getElementById("attendanceBox");
const incomeBox = document.getElementById("incomeBox");
const marksTileStatus = document.getElementById("marksTileStatus");
const attendanceTileStatus = document.getElementById("attendanceTileStatus");
const incomeTileStatus = document.getElementById("incomeTileStatus");
const decisionDetails = document.getElementById("decisionDetails");

let activeRuleKey = null;
let lastEvaluation = null;

function closeRulePopover() {
  activeRuleKey = null;
  rulePopover.classList.add("hidden");
  document.querySelectorAll(".rule-pill-btn").forEach((btn) => {
    btn.classList.remove("active");
    btn.setAttribute("aria-expanded", "false");
  });
}

document.querySelectorAll(".rule-pill-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const key = btn.getAttribute("data-rule");
    if (activeRuleKey === key) {
      closeRulePopover();
      return;
    }
    const info = RULE_DETAILS[key];
    if (!info) return;

    activeRuleKey = key;
    document.querySelectorAll(".rule-pill-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-expanded", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-expanded", "true");

    popoverTitle.textContent = info.title;
    popoverMetric.textContent = info.metric;
    popoverDesc.textContent = info.desc;
    rulePopover.classList.remove("hidden");
  });
});

closePopoverBtn.addEventListener("click", closeRulePopover);

document.addEventListener("click", (e) => {
  if (!rulesWidget.contains(e.target)) {
    closeRulePopover();
  }
});

function sanitizeName(raw) {
  const cleaned = String(raw || "").replace(/[\u0000-\u001F\u007F]/g, "").trim();
  if (!cleaned) return "";
  return cleaned
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setFieldError(inputEl, errorId, message) {
  const errorEl = document.getElementById(errorId);
  errorEl.textContent = message;
  if (message) {
    inputEl.classList.add("invalid");
  } else {
    inputEl.classList.remove("invalid");
  }
}

function updateLiveIndicators() {
  const marksCard = document.getElementById("marksCard");
  const marksPill = document.getElementById("marksLivePill");
  const mRaw = marksInput.value.trim();
  const mVal = Number(mRaw);

  if (mRaw !== "" && Number.isFinite(mVal) && mVal >= 0 && mVal <= 100) {
    if (mVal >= POLICY.minMarks) {
      marksCard.className = "metric-input-card valid-state";
      marksPill.className = "live-pill ok";
      marksPill.textContent = mVal >= POLICY.fullScholarshipMarks ? "Full Tier" : "Partial Tier";
    } else {
      marksCard.className = "metric-input-card warn-state";
      marksPill.className = "live-pill bad";
      marksPill.textContent = "Below 80%";
    }
  } else {
    marksCard.className = "metric-input-card";
    marksPill.className = "live-pill";
    marksPill.textContent = "0 – 100%";
  }

  const attCard = document.getElementById("attendanceCard");
  const attPill = document.getElementById("attendanceLivePill");
  const aRaw = attendanceInput.value.trim();
  const aVal = Number(aRaw);

  if (aRaw !== "" && Number.isFinite(aVal) && aVal >= 0 && aVal <= 100) {
    if (aVal >= POLICY.minAttendance) {
      attCard.className = "metric-input-card valid-state";
      attPill.className = "live-pill ok";
      attPill.textContent = "Meets Rule";
    } else {
      attCard.className = "metric-input-card warn-state";
      attPill.className = "live-pill bad";
      attPill.textContent = "Below 85%";
    }
  } else {
    attCard.className = "metric-input-card";
    attPill.className = "live-pill";
    attPill.textContent = "0 – 100%";
  }

  const incCard = document.getElementById("incomeCard");
  const incPill = document.getElementById("incomeLivePill");
  const iRaw = incomeInput.value.trim();
  const iVal = Number(iRaw);

  if (iRaw !== "" && Number.isFinite(iVal) && iVal >= 0) {
    if (iVal <= POLICY.maxIncome) {
      incCard.className = "metric-input-card income-card valid-state";
      incPill.className = "live-pill ok";
      incPill.textContent = "Within Limit";
    } else {
      incCard.className = "metric-input-card income-card warn-state";
      incPill.className = "live-pill bad";
      incPill.textContent = "Over Limit";
    }
  } else {
    incCard.className = "metric-input-card income-card";
    incPill.className = "live-pill";
    incPill.textContent = "PKR / Month";
  }
}

function validateInputs() {
  let valid = true;

  const cleanName = sanitizeName(studentNameInput.value);
  if (!cleanName) {
    setFieldError(studentNameInput, "nameError", "Student name cannot be empty.");
    valid = false;
  } else {
    setFieldError(studentNameInput, "nameError", "");
  }

  const marksVal = Number(marksInput.value);
  if (marksInput.value.trim() === "" || !Number.isFinite(marksVal) || marksVal < 0 || marksVal > 100) {
    setFieldError(marksInput, "marksError", "Enter valid marks between 0 and 100.");
    valid = false;
  } else {
    setFieldError(marksInput, "marksError", "");
  }

  const attendanceVal = Number(attendanceInput.value);
  if (
    attendanceInput.value.trim() === "" ||
    !Number.isFinite(attendanceVal) ||
    attendanceVal < 0 ||
    attendanceVal > 100
  ) {
    setFieldError(attendanceInput, "attendanceError", "Enter valid attendance between 0 and 100.");
    valid = false;
  } else {
    setFieldError(attendanceInput, "attendanceError", "");
  }

  const incomeVal = Number(incomeInput.value);
  if (incomeInput.value.trim() === "" || !Number.isFinite(incomeVal) || incomeVal < 0) {
    setFieldError(incomeInput, "incomeError", "Monthly income cannot be negative or empty.");
    valid = false;
  } else {
    setFieldError(incomeInput, "incomeError", "");
  }

  if (!valid) return null;

  return {
    name: cleanName,
    marks: Math.round(marksVal * 100) / 100,
    attendance: Math.round(attendanceVal * 100) / 100,
    income: Math.round(incomeVal * 100) / 100
  };
}

function evaluateEligibility(data) {
  const reasons = [];

  if (data.marks < POLICY.minMarks) {
    reasons.push(`Marks (${data.marks.toFixed(2)}%) are below the minimum ${POLICY.minMarks}% requirement.`);
  }
  if (data.attendance < POLICY.minAttendance) {
    reasons.push(`Attendance (${data.attendance.toFixed(2)}%) is below the minimum ${POLICY.minAttendance}% requirement.`);
  }
  if (data.income > POLICY.maxIncome) {
    reasons.push(
      `Monthly family income (Rs. ${data.income.toLocaleString("en-PK")}) exceeds the Rs. ${POLICY.maxIncome.toLocaleString("en-PK")} limit.`
    );
  }

  if (reasons.length === 0) {
    const isFull = data.marks >= POLICY.fullScholarshipMarks;
    return {
      eligible: true,
      tier: isFull ? "Full Scholarship" : "Partial Scholarship",
      sub: isFull ? "100% Tuition Fee Waiver Approved" : "50% Partial Tuition Fee Waiver Approved",
      note: isFull
        ? "All eligibility rules met with 90% or higher academic marks. Student qualifies for a Full Scholarship."
        : "All eligibility rules met with 80%–89.99% academic marks. Student qualifies for a Partial Scholarship.",
      reasons: []
    };
  }

  return {
    eligible: false,
    tier: "Not Eligible",
    sub: "Application Does Not Meet Policy Criteria",
    note: "Scholarship cannot be awarded due to the following exact reason(s):",
    reasons
  };
}

function renderReport(data, result) {
  lastEvaluation = { data, result };
  emptyState.classList.add("hidden");
  reportCard.classList.remove("hidden");
  printBtn.disabled = false;
  downloadSlipBtn.disabled = false;

  statusBanner.classList.remove("eligible", "ineligible");
  statusBanner.classList.add(result.eligible ? "eligible" : "ineligible");

  statusTag.textContent = result.eligible ? "ELIGIBLE" : "NOT ELIGIBLE";
  awardTitle.textContent = result.tier;
  awardSub.textContent = result.sub;
  reportName.textContent = data.name;

  reportMarks.textContent = `${data.marks.toFixed(2)}%`;
  reportAttendance.textContent = `${data.attendance.toFixed(2)}%`;
  reportIncome.textContent = `Rs. ${data.income.toLocaleString("en-PK")}`;

  const mPass = data.marks >= POLICY.minMarks;
  const aPass = data.attendance >= POLICY.minAttendance;
  const iPass = data.income <= POLICY.maxIncome;

  marksBox.className = `summary-tile ${mPass ? "pass" : "fail"}`;
  marksTileStatus.textContent = mPass ? "Meets Rule" : "Below Limit";

  attendanceBox.className = `summary-tile ${aPass ? "pass" : "fail"}`;
  attendanceTileStatus.textContent = aPass ? "Meets Rule" : "Below Limit";

  incomeBox.className = `summary-tile ${iPass ? "pass" : "fail"}`;
  incomeTileStatus.textContent = iPass ? "Within Limit" : "Exceeds Limit";

  decisionDetails.innerHTML = "";
  decisionDetails.className = `remarks-panel ${result.eligible ? "ok" : "fail"}`;

  const p = document.createElement("p");
  p.style.margin = "0";
  p.style.fontWeight = "600";
  p.textContent = result.note;
  decisionDetails.appendChild(p);

  if (result.reasons.length > 0) {
    const ul = document.createElement("ul");
    result.reasons.forEach((reason) => {
      const li = document.createElement("li");
      li.textContent = reason;
      ul.appendChild(li);
    });
    decisionDetails.appendChild(ul);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const validData = validateInputs();
  if (!validData) return;
  renderReport(validData, evaluateEligibility(validData));
});

[marksInput, attendanceInput, incomeInput].forEach((input) => {
  input.addEventListener("input", () => {
    document.querySelectorAll(".preset-card").forEach((c) => c.classList.remove("active"));
    updateLiveIndicators();
  });
});

document.querySelectorAll(".preset-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".preset-card").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");

    const preset = PRESETS[btn.getAttribute("data-preset")];
    if (!preset) return;
    studentNameInput.value = preset.name;
    marksInput.value = preset.marks;
    attendanceInput.value = preset.attendance;
    incomeInput.value = preset.income;
    updateLiveIndicators();

    const validData = validateInputs();
    if (validData) {
      renderReport(validData, evaluateEligibility(validData));
    }
  });
});

resetBtn.addEventListener("click", () => {
  form.reset();
  lastEvaluation = null;
  document.querySelectorAll(".preset-card").forEach((c) => c.classList.remove("active"));
  setFieldError(studentNameInput, "nameError", "");
  setFieldError(marksInput, "marksError", "");
  setFieldError(attendanceInput, "attendanceError", "");
  setFieldError(incomeInput, "incomeError", "");
  updateLiveIndicators();
  reportCard.classList.add("hidden");
  emptyState.classList.remove("hidden");
  printBtn.disabled = true;
  downloadSlipBtn.disabled = true;
});

printBtn.addEventListener("click", () => {
  window.print();
});

downloadSlipBtn.addEventListener("click", () => {
  if (!lastEvaluation) return;
  const { data, result } = lastEvaluation;
  const safeName = escapeHtml(data.name);
  const safeTier = escapeHtml(result.tier);
  const safeNote = escapeHtml(result.note);
  const reasonsHtml = result.reasons.length
    ? `<ul>${result.reasons.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>`
    : "";

  const slipHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Scholarship Evaluation Slip - ${safeName}</title>
<style>
  body { font-family: Arial, sans-serif; background: #ffffff; color: #0f172a; padding: 32px; }
  .box { max-width: 660px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 10px; padding: 26px; }
  .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1e3a8a; padding-bottom: 12px; }
  h1 { font-size: 19px; margin: 0; color: #1e3a8a; }
  .badge { padding: 5px 12px; border-radius: 999px; font-weight: bold; font-size: 12px; background: ${result.eligible ? "#dcfce7" : "#fee2e2"}; color: ${result.eligible ? "#166534" : "#991b1b"}; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 18px 0; }
  .cell { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 12px; }
  .cell span { display: block; font-size: 11px; color: #64748b; }
  .cell strong { font-size: 15px; }
  .note { padding: 12px 14px; border-radius: 8px; background: ${result.eligible ? "#eff6ff" : "#fef2f2"}; color: ${result.eligible ? "#1e3a8a" : "#991b1b"}; }
</style>
</head>
<body>
  <div class="box">
    <div class="top">
      <h1>University Financial Aid Office &mdash; Evaluation Slip</h1>
      <span class="badge">${result.eligible ? "ELIGIBLE" : "NOT ELIGIBLE"}</span>
    </div>
    <div class="grid">
      <div class="cell"><span>Applicant Name</span><strong>${safeName}</strong></div>
      <div class="cell"><span>Scholarship Award</span><strong>${safeTier}</strong></div>
      <div class="cell"><span>Academic Marks</span><strong>${data.marks.toFixed(2)}%</strong></div>
      <div class="cell"><span>Class Attendance</span><strong>${data.attendance.toFixed(2)}%</strong></div>
      <div class="cell"><span>Monthly Family Income</span><strong>Rs. ${data.income.toLocaleString("en-PK")}</strong></div>
      <div class="cell"><span>Policy Criteria</span><strong>&ge;80% Marks | &ge;85% Att. | &le;Rs. 50,000</strong></div>
    </div>
    <div class="note"><strong>${safeNote}</strong>${reasonsHtml}</div>
  </div>
</body>
</html>`;

  const blob = new Blob([slipHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "student";
  a.href = url;
  a.download = `scholarship_slip_${slug}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});