// Get involved page: sign-up form that saves to a Google Sheet.
// Links can pre-fill the form:
//   join.html?role=volunteer          → picks "I want to help" (family-day | family-day-volunteer | thanksgiving | swimming | youth | youth-volunteer | parent | volunteer)
//   join.html?interest=chess          → ticks a program (ids from js/data/programs.js)
//   join.html?ideas=drop-in,council   → lists "Coming next" picks in the suggestion box
// A role whose option is paused (hidden in join.html) is ignored, so the form stays on swimming.

// Google Sheets endpoint: paste the Web app URL from Apps Script here (see google-apps-script.gs).
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzEBoYzrU6yMpcWz3CdA6v_CRrtJI3gc1eFZ5T49rEM_HDeRHi_ZyaSapaeTND7xJC7/exec";

/* Program checkboxes */
$("#interests").insertAdjacentHTML(
  "beforeend",
  YOT.activePrograms
    .map((p) => `<label><input type="checkbox" name="interests" value="${YOT.esc(p.name)}" data-id="${p.id}">${YOT.esc(p.name)}</label>`)
    .join("")
);

/* Get involved: role tabs + form */
const roleTitles = {
  "Family Fun Day – family": "Register your family for Family Fun Day",
  "Family Fun Day – volunteer": "Volunteer at Family Fun Day",
  "Thanksgiving programs": "Register for Thanksgiving",
  "Swimming registration": "Register for swimming",
  "Youth member": "Sign up as a youth member",
  "Youth volunteer": "Sign up as a youth volunteer",
  Parent: "Get updates for your family",
  "Volunteer or mentor": "Offer to help",
};
$$(".path").forEach((p) =>
  p.addEventListener("click", () => {
    $$(".path").forEach((x) => {
      x.classList.toggle("is-on", x === p);
      x.setAttribute("aria-selected", x === p);
    });
    $("#role").value = p.dataset.role;
    $("#form-title").textContent = roleTitles[p.dataset.role];
  })
);


const form = $("#join-form");
const status = $("#form-status");
const submitBtn = $("button[type=submit]", form);

// Show only the fields that fit the selected role; hidden fields are disabled so they're skipped.
function syncRoleFields() {
  const key = { "Family Fun Day – family": "fam", "Family Fun Day – volunteer": "famvol", "Thanksgiving programs": "tg", "Swimming registration": "swim", "Youth member": "youth", "Youth volunteer": "youthvol", Parent: "parent", "Volunteer or mentor": "volunteer" }[$("#role").value];
  $$("[data-for]", form).forEach((el) => {
    const on = el.dataset.for.split(" ").includes(key);
    el.hidden = !on;
    $$("input, textarea, select", el).forEach((i) => (i.disabled = !on));
    if (el.matches("input, textarea, select")) el.disabled = !on;
  });
  // Swimming (ages 10–18) and Thanksgiving (ages 12–18) are filled in by a parent, about the child.
  $$("[data-swim]", form).forEach((s) => {
    if (!s.dataset.default) s.dataset.default = s.textContent;
    s.textContent = s.dataset[key] || s.dataset.default;
  });
  const ages = { swim: [10, 18], tg: [12, 18] }[key] || [5, 25];
  $("#age").min = ages[0];
  $("#age").max = ages[1];
}
$$(".path").forEach((p) => p.addEventListener("click", syncRoleFields));
syncRoleFields();

function setStatus(msg, kind) {
  status.textContent = msg;
  status.className = "form-status" + (kind ? " is-" + kind : "");
}

function validate() {
  let first = null;
  $$("[required]", form).forEach((el) => {
    if (el.disabled) return;
    const bad = el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity();
    el.setAttribute("aria-invalid", bad);
    if (el.type === "checkbox") el.closest("label").setAttribute("aria-invalid", bad);
    if (bad && !first) first = el;
  });
  // Checkbox groups where at least one box must be ticked: Thanksgiving days, Family Fun Day volunteer tasks.
  [["tg_days", "#tg-days"], ["fam_help", "#famvol-help"]].forEach(([name, box]) => {
    const boxes = $$(`[name=${name}]`, form);
    const none = !boxes[0].disabled && !boxes.some((d) => d.checked);
    $(box).setAttribute("aria-invalid", none);
    // Report whichever problem comes first on the form.
    if (none && (!first || boxes[0].compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING)) first = boxes[0];
  });
  return first;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const bad = validate();
  if (bad) {
    setStatus(
      bad.name === "tg_days"
        ? "Pick at least one day."
        : bad.name === "fam_help"
        ? "Pick at least one way you can help."
        : bad.name === "fam_adults" || bad.name === "fam_kids"
        ? "Enter how many adults and kids are coming."
        : bad.name === "tg_ok"
        ? "Check the box to give permission as the parent or guardian."
        : bad.name === "age" && $("#role").value === "Thanksgiving programs" && bad.value
        ? "The Thanksgiving programs are for ages 12 to 18."
        : bad.name === "swim_ok"
        ? "Check the box to confirm you understand the swimming fees and requirements."
        : bad.type === "checkbox"
        ? "Check the box to confirm a parent or guardian knows you're signing up."
        : bad.name === "age" && $("#role").value === "Swimming registration" && bad.value
        ? "Swimming is for ages 10 to 18."
        : bad.type === "email" && bad.value
        ? "That email doesn't look complete. Check it and try again."
        : "Fill in the highlighted fields so we can reach you.",
      "error"
    );
    bad.focus();
    return;
  }
  if (form.website.value) return; // spam bot filled the hidden field

  const data = new FormData(form);
  data.set("interests", data.getAll("interests").join(", "));
  // The sheet has no swimming columns, so the group and the agreement go in existing ones.
  if (data.get("role") === "Swimming registration") {
    data.set("interests", "Swimming (" + data.get("swim_gender") + "), group after tryout");
    data.set("guardian_ok", "Agreed to swim fees, fins and SafeSport");
    data.delete("swim_gender");
    data.delete("swim_ok");
  }
  // Thanksgiving: the days, the parent's volunteer offer and the permission go in existing sheet columns.
  if (data.get("role") === "Thanksgiving programs") {
    data.set("interests", "Thanksgiving: " + data.getAll("tg_days").join(" + "));
    data.set("help", data.get("tg_volunteer") ? "Parent can volunteer" : "");
    data.set("guardian_ok", "Parent gave permission");
    ["tg_days", "tg_volunteer", "tg_ok"].forEach((k) => data.delete(k));
  }
  // Family Fun Day: the head count, activities, dish and volunteer tasks go in existing sheet columns.
  if (data.get("role") === "Family Fun Day – family") {
    const ages = data.get("fam_ages") ? ` (ages ${data.get("fam_ages")})` : "";
    data.set("children", `${data.get("fam_adults")} adults, ${data.get("fam_kids")} kids${ages}`);
    data.set("interests", "Family Fun Day: " + (data.getAll("fam_acts").join(", ") || "attending"));
    data.set("help", data.get("fam_dish") ? "Bringing: " + data.get("fam_dish") : "");
  }
  if (data.get("role") === "Family Fun Day – volunteer") {
    data.set("interests", "Family Fun Day volunteer");
    data.set("help", data.getAll("fam_help").join(", "));
  }
  ["fam_adults", "fam_kids", "fam_ages", "fam_acts", "fam_dish", "fam_help"].forEach((k) => data.delete(k));
  data.delete("website");

  submitBtn.disabled = true;
  setStatus("Sending your sign-up…");
  try {
    if (SHEET_URL.startsWith("PASTE")) throw new Error("Sign-ups aren't connected yet — SHEET_URL is not set in js/join.js.");
    let json;
    try {
      // Sent as a plain form post, which Google Apps Script reads reliably.
      const res = await fetch(SHEET_URL, { method: "POST", body: new URLSearchParams(data) });
      json = await res.json();
    } catch {
      throw new Error("NETWORK");
    }
    // The sheet answered but couldn't save: show its reason so it can be fixed.
    if (json.result !== "success") throw new Error(`The sign-up sheet couldn't save this: ${json.error || "unknown error"}`);
    setStatus(
      data.get("role") === "Family Fun Day – family"
        ? `Thanks, ${data.get("name").split(" ")[0]}! Your family is registered for Family Fun Day. See you Saturday at Mamma House!`
        : data.get("role") === "Family Fun Day – volunteer"
        ? `Thanks, ${data.get("name").split(" ")[0]}! You're signed up to volunteer at Family Fun Day. We'll contact you before Saturday.`
        : data.get("role") === "Thanksgiving programs"
        ? `Thanks! ${data.get("name").split(" ")[0]} is registered for the Thanksgiving programs. See you there!`
        : data.get("role") === "Swimming registration"
        ? `Thanks! ${data.get("name").split(" ")[0]} is registered for swimming. We'll contact you about the tryout and next steps with the Iowa City Eels.`
        : `Thanks, ${data.get("name").split(" ")[0]}! You're signed up — we'll reach out before the next event.`,
      "ok"
    );
    form.reset();
    $("#role").value = $(".path.is-on").dataset.role;
    syncRoleFields();
    $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
  } catch (err) {
    setStatus(
      err.message === "NETWORK"
        ? "Your sign-up didn't go through. Check your connection and try again."
        : err.message,
      "error"
    );
    console.error(err);
  } finally {
    submitBtn.disabled = false;
  }
});

/* Pre-fill from the link */
const params = new URLSearchParams(location.search);
const roleParam = { "family-day": "Family Fun Day – family", "family-day-volunteer": "Family Fun Day – volunteer", swimming: "Swimming registration", youth: "Youth member", "youth-volunteer": "Youth volunteer", parent: "Parent", volunteer: "Volunteer or mentor" }[params.get("role")];
const roleTab = roleParam && $(`.path[data-role="${roleParam}"]`);
if (roleTab && !roleTab.hidden) roleTab.click();

// "Sign up as a youth volunteer" on this page picks that option and scrolls up to the form.
$$("[data-pick-role]").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    $(`.path[data-role="${a.dataset.pickRole}"]`).click();
    $("#signup").scrollIntoView({ behavior: "smooth" });
  })
);
const interest = params.get("interest");
if (interest) {
  const box = $(`#interests input[data-id="${CSS.escape(interest)}"]`);
  if (box) box.checked = true;
}
const ideas = (params.get("ideas") || "")
  .split(",")
  .map((id) => (YOT.ideas || []).find((i) => i.id === id))
  .filter(Boolean);
if (ideas.length) {
  $("#suggest-form").elements.suggestion.value = `New programs I'd join: ${ideas.map((i) => i.name).join(", ")}.`;
  $("#suggest-form").elements.topic.value = "A new program or activity";
}

/* Suggestions form: saved to the "Suggestions" tab of the same Google Sheet. */
const suggestForm = $("#suggest-form");
const suggestStatus = $("#suggest-status");
const setSuggestStatus = (msg, kind) => {
  suggestStatus.textContent = msg;
  suggestStatus.className = "form-status" + (kind ? " is-" + kind : "");
};
suggestForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const box = suggestForm.elements.suggestion;
  const empty = !box.value.trim();
  box.setAttribute("aria-invalid", empty);
  if (empty) {
    setSuggestStatus("Write your suggestion first, then send it.", "error");
    box.focus();
    return;
  }
  if (suggestForm.elements.website.value) return; // spam bot filled the hidden field

  const data = new FormData(suggestForm);
  data.delete("website");
  const btn = $("button[type=submit]", suggestForm);
  btn.disabled = true;
  setSuggestStatus("Sending your suggestion…");
  try {
    if (SHEET_URL.startsWith("PASTE")) throw new Error("Suggestions aren't connected yet — SHEET_URL is not set in js/join.js.");
    let json;
    try {
      const res = await fetch(SHEET_URL, { method: "POST", body: new URLSearchParams(data) });
      json = await res.json();
    } catch {
      throw new Error("Your suggestion didn't go through. Check your connection and try again.");
    }
    if (json.result !== "success") throw new Error(`The suggestion box couldn't save this: ${json.error || "unknown error"}`);
    setSuggestStatus("Thank you! Your suggestion was sent to our board.", "ok");
    suggestForm.reset();
    box.removeAttribute("aria-invalid");
  } catch (err) {
    setSuggestStatus(err.message, "error");
    console.error(err);
  } finally {
    btn.disabled = false;
  }
});
