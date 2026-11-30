import { compare } from "./matcher.mjs";

const exampleJob = "Software Developer Intern\n"
  + "Required skills: Python, Java, SQL, Git, REST APIs, Docker.\n"
  + "Preferred skills: React, TensorFlow, Redis.\n\n"
  + "Eligibility\n"
  + "Graduating in 2027 with a B.Tech in Computer Science or Information Technology.\n"
  + "Minimum CGPA of 7.0/10.\n"
  + "Location: Pune, hybrid.\n"
  + "Duration: 3 to 6 months.";

const exampleResume = "Sam Kumar\n"
  + "Education\n"
  + "B.Tech in Computer Science | Expected graduation: 2027\n"
  + "CGPA: 8.1/10\n"
  + "Skills: Python, Java, SQL, Git, React\n\n"
  + "Projects\n"
  + "Campus Planner | Java, SQL, Git\n"
  + "Built REST APIs for timetable management and stored schedules in a SQL database.\n"
  + "Data Quality Checker | Python, SQL\n"
  + "Automated checks for missing and duplicate records before importing data.\n"
  + "Student Events Board | React\n"
  + "Built a React interface that reads campus events through a REST API.\n"
  + "Pathfinding Visualizer | Java\n"
  + "Implemented a grid-based shortest-path visualizer.";

const emptyCopy = {
  skills: ["See what lines up", "Matched and missing skills will appear here with excerpts from your texts."],
  eligibility: ["Check the role’s criteria", "Graduation, degree, location and other criteria will appear here when mentioned."],
  projects: ["Find projects to highlight", "Up to three projects from your résumé will appear here, ranked by skill overlap."],
};

const byId = (id) => document.getElementById(id);
const inputs = [byId("job"), byId("resume")];
const panel = byId("result-panel");
const tabs = [...document.querySelectorAll('[role="tab"]')];
const scoreHeading = byId("score-heading");
const announcement = byId("announcement");
const number = new Intl.NumberFormat("en-IN");
let activeTab = "skills";
let result = null;
let hasCompared = false;
let sample = false;
let updateTimer;

function element(tag, className, content) {
  const child = document.createElement(tag);
  if (className) child.className = className;
  if (content) child.textContent = content;
  return child;
}

function sourceLine(label, content) {
  const line = element("p");
  line.append(element("strong", "", label + " "), document.createTextNode(content));
  return line;
}

function emptyState(title, detail) {
  const content = byId("empty-state").content.cloneNode(true);
  content.querySelector(".empty-title").textContent = title;
  content.querySelector(".empty-detail").textContent = detail;
  return content;
}

function statusLabel(score) {
  if (score >= 80) return "Strong overlap";
  if (score >= 50) return "Moderate overlap";
  if (score > 0) return "Limited overlap";
  return "No skills matched";
}

function renderScore() {
  const score = result?.score ?? null;
  const scoreRing = byId("score-ring");
  scoreRing.style.setProperty("--progress", (score ?? 0) + "%");
  byId("score-value").textContent = score === null ? "—" : score + "%";
  if (score === null) scoreRing.setAttribute("aria-hidden", "true");
  else {
    scoreRing.removeAttribute("aria-hidden");
    scoreRing.setAttribute("role", "img");
    scoreRing.setAttribute("aria-label", score + "% skill match");
  }
  scoreHeading.textContent = !result ? "Ready to compare" : score === null ? "No skills identified" : statusLabel(score);
  const matched = result?.skills.filter(({ resumeEvidence }) => resumeEvidence).length;
  const exampleLabel = sample && result ? "Example · " : "";
  byId("score-detail").textContent = exampleLabel + (!result ? "Add both texts to see your skill match."
    : score === null ? "Add a skills list to the job description to calculate a score."
      : matched + " of " + result.skills.length + " skills found in your résumé.");
  for (const name of ["skills", "eligibility", "projects"]) {
    const node = byId(name + "-count");
    node.hidden = !result;
    node.textContent = result ? String(result[name].length) : "";
  }
}

function renderSkills() {
  if (!result.skills.length) {
    panel.append(emptyState("No skills identified", "Try pasting the role’s skills section or using a line such as “Required skills: Python, SQL.”"));
    return;
  }
  panel.append(element("p", "subtle result-meta", "Select a skill to see the evidence."));
  const evidence = element("div", "evidence");
  evidence.id = "skill-evidence";
  evidence.hidden = true;
  evidence.setAttribute("aria-live", "polite");

  const matched = result.skills.filter(({ resumeEvidence }) => resumeEvidence);
  const missing = result.skills.filter(({ resumeEvidence }) => !resumeEvidence);
  for (const [items, label, isMissing, emptyText] of [
    [matched, "Matched skills", false, "No listed skills were found in your résumé."],
    [missing, "Missing from résumé", true, "All identified skills were found in your résumé."],
  ]) {
    const group = element("section", "skill-group");
    const head = element("div", "section-top");
    head.append(element("h3", "", label), element("span", "group-count", String(items.length)));
    group.append(head);
    const chips = element("div", "chips");
    for (const skill of items) {
      const chip = element("button", "chip" + (isMissing ? " missing" : ""), skill.name);
      chip.type = "button";
      chip.setAttribute("aria-pressed", "false");
      chip.setAttribute("aria-controls", "skill-evidence");
      chip.addEventListener("click", () => {
        const wasSelected = chip.getAttribute("aria-pressed") === "true";
        panel.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
        evidence.hidden = wasSelected;
        if (wasSelected) return;
        chip.setAttribute("aria-pressed", "true");
        evidence.replaceChildren(sourceLine(skill.name, skill.type === "preferred" ? "· Preferred skill" : "· Core skill"),
          sourceLine("Role", "“" + skill.jobEvidence + "”"),
          sourceLine("Résumé", skill.resumeEvidence ? "“" + skill.resumeEvidence + "”" : "No matching mention found."));
      });
      chips.append(chip);
    }
    group.append(items.length ? chips : element("p", "subtle", emptyText));
    panel.append(group);
  }
  panel.append(evidence);
}

function detailItem(title, badge, preview, content) {
  const item = element("li");
  const details = element("details", "result-item");
  const summary = element("summary");
  const row = element("span", "summary-row");
  row.append(element("strong", "", title), badge);
  summary.append(row, element("span", "summary-preview subtle", preview));
  details.append(summary, ...content);
  item.append(details);
  return item;
}

function renderEligibility() {
  if (!result.eligibility.length) {
    panel.append(emptyState("No eligibility details found", "Add the role’s eligibility, location or availability requirements if the posting lists them."));
    return;
  }
  panel.append(element("p", "subtle result-meta", "Expand a criterion to read the wording and any résumé evidence."));
  const labels = { found: "Résumé evidence", review: "Verify", mismatch: "Possible mismatch" };
  const list = element("ul", "item-list");
  for (const { label, status, requirement, evidence } of result.eligibility) {
    const content = [sourceLine("Role", "“" + requirement + "”")];
    if (evidence) content.push(sourceLine("Résumé", "“" + evidence + "”"));
    else content.push(element("p", "subtle", "Check this criterion against your situation."));
    list.append(detailItem(label, element("span", "badge " + status, labels[status]), requirement, content));
  }
  panel.append(list);
}

function renderProjects() {
  if (!result.projects.length) {
    panel.append(emptyState("No projects found", "Add a Projects heading, then put each project title and its description on separate lines."));
    return;
  }
  panel.append(element("p", "subtle result-meta", "Ranked by the role skills each project demonstrates."));
  const list = element("ol", "item-list");
  for (const project of result.projects) {
    const count = project.matches.length;
    const summary = count ? count + (count === 1 ? " skill matched" : " skills matched") : "No direct overlap";
    const matchDetails = count ? project.matches.join(" · ") : "No listed role skills were found in this project.";
    const content = [element("p", "subtle", matchDetails)];
    if (project.evidence.length) {
      content.push(...project.evidence.map((line) => element("p", "subtle", "“" + line + "”")));
    } else {
      content.push(element("p", "subtle", "Add a short description of what you built to improve the comparison."));
    }
    list.append(detailItem(project.title, element("span", count ? "badge found" : "badge", summary), matchDetails, content));
  }
  panel.append(list);
}

function renderPanel() {
  panel.replaceChildren();
  if (!result) panel.append(emptyState(...emptyCopy[activeTab]));
  else if (activeTab === "skills") renderSkills();
  else if (activeTab === "eligibility") renderEligibility();
  else renderProjects();
}

function selectTab(tab, focus = false) {
  activeTab = tab.id.replace("-tab", "");
  for (const button of tabs) {
    const selected = button === tab;
    button.tabIndex = selected ? 0 : -1;
    button.setAttribute("aria-selected", String(selected));
  }
  panel.setAttribute("aria-labelledby", tab.id);
  renderPanel();
  if (focus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    const choices = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(choices, event.key)) return;
    event.preventDefault();
    selectTab(tabs[choices[event.key]], true);
  });
});

function showCounts() {
  for (const input of inputs) {
    const atLimit = input.value.length >= input.maxLength;
    byId(input.id + "-count").textContent = number.format(input.value.length) + (atLimit ? " character limit reached" : " characters");
  }
}

function refresh() {
  clearTimeout(updateTimer);
  const [job, resume] = inputs.map((input) => input.value.trim());
  result = job && resume ? compare(job, resume) : null;
  renderScore();
  renderPanel();
}

function hideError() {
  byId("form-error").hidden = true;
  inputs.forEach((input) => input.removeAttribute("aria-invalid"));
}

function announceResult() {
  announcement.textContent = result?.score === null ? "Comparison complete. No skills identified."
    : (sample ? "Example loaded. " : "") + result.score + "% skill match. Results are ready.";
}

for (const input of inputs) {
  input.addEventListener("input", () => {
    sample = false;
    showCounts();
    hideError();
    if (hasCompared) {
      clearTimeout(updateTimer);
      updateTimer = setTimeout(refresh, 180);
    }
  });
}

byId("comparison").addEventListener("submit", (event) => {
  event.preventDefault();
  const missing = inputs.filter((input) => !input.value.trim());
  if (missing.length) {
    const message = byId("form-error");
    message.textContent = missing.length === 2 ? "Paste both texts to compare."
      : missing[0].id === "job" ? "Paste a job description to compare." : "Paste your résumé text to compare.";
    message.hidden = false;
    missing.forEach((input) => input.setAttribute("aria-invalid", "true"));
    missing[0].focus();
    return;
  }
  hideError();
  hasCompared = true;
  refresh();
  announceResult();
  scoreHeading.setAttribute("tabindex", "-1");
  scoreHeading.focus({ preventScroll: true });
  scoreHeading.scrollIntoView({ block: "nearest" });
});

byId("example").addEventListener("click", () => {
  inputs[0].value = exampleJob;
  inputs[1].value = exampleResume;
  sample = true;
  hasCompared = true;
  showCounts();
  hideError();
  selectTab(tabs[0]);
  refresh();
  announceResult();
});

byId("clear").addEventListener("click", () => {
  inputs.forEach((input) => { input.value = ""; });
  sample = false;
  hasCompared = false;
  showCounts();
  hideError();
  refresh();
  selectTab(tabs[0]);
  announcement.textContent = "Both texts cleared.";
  inputs[0].focus();
});

showCounts();
renderScore();
renderPanel();
