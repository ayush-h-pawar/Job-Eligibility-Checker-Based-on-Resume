const skillList = [
  "Python", "Java", "JavaScript|JS|ECMAScript", "TypeScript|TS", "C++|CPP", "C#|C Sharp",
  "C programming|C language", "Rust", "Kotlin", "Swift", "Ruby", "PHP",
  "VBScript|VB Script|Visual Basic Script", "Visual Basic|VB.NET", "VBA", "PowerShell", "Bash|Shell scripting",
  "R programming|R language", "MATLAB",
  "HTML|HTML5", "CSS|CSS3", "Tailwind CSS|Tailwind", "Bootstrap", "React Native", "React|React.js|ReactJS",
  "Angular|AngularJS", "Vue|Vue.js|VueJS", "Svelte", "Next.js|NextJS", "Node.js|NodeJS|Node JS",
  "Express.js|ExpressJS", "Redux", "Spring Boot|SpringBoot", "Spring Framework", "Django", "Flask", "FastAPI",
  ".NET|Dotnet", "ASP.NET", "GraphQL", "REST APIs|REST API|RESTful API|RESTful APIs|RESTful services",
  "Microservices", "Web development", "Full-stack development|Full stack development",
  "Frontend development|Front-end development", "Backend development|Back-end development", "API integration",
  "SQL", "NoSQL", "MySQL", "PostgreSQL|Postgres", "SQLite", "SQL Server|MSSQL", "MongoDB", "Redis",
  "Firebase", "Supabase", "DynamoDB", "Elasticsearch", "Database design", "Data modeling",
  "Data structures|DSA", "Algorithms|DSA", "Object-oriented programming|OOP|OOPS", "System design",
  "Git", "GitHub Actions", "GitHub", "GitLab", "Bitbucket", "Linux|GNU/Linux", "Docker", "Kubernetes|K8s",
  "Terraform", "Jenkins", "CI/CD|Continuous integration|Continuous delivery", "AWS Lambda", "AWS|Amazon Web Services",
  "Azure DevOps", "Azure Pipelines", "Azure|Microsoft Azure", "Google Cloud|GCP|Google Cloud Platform", "Cloud computing",
  "Excel|Microsoft Excel|MS Excel", "Google Sheets", "Power BI|PowerBI", "Tableau", "Looker", "Pandas",
  "NumPy", "Matplotlib", "Seaborn", "Statistics|Statistical analysis", "Data analysis|Data analytics",
  "Data visualization|Data visualisation", "Data cleaning|Data preprocessing", "ETL|ELT", "Apache Spark|PySpark",
  "Apache Kafka|Kafka", "Apache Airflow|Airflow", "Snowflake", "Databricks", "Hadoop",
  "Machine learning|ML", "Deep learning", "TensorFlow|Tensor Flow", "Keras", "PyTorch|Py Torch",
  "scikit-learn|scikit learn|sklearn", "OpenCV|Open CV", "MediaPipe|Media Pipe",
  "Computer vision", "Image classification", "Object detection", "Natural language processing|NLP",
  "Generative AI|GenAI", "Large language models|Large language model|LLMs|LLM",
  "Retrieval-augmented generation|Retrieval augmented generation|RAG", "Prompt engineering", "Hugging Face",
  "LangChain", "LangGraph", "MLOps", "Model evaluation", "Model deployment", "Transfer learning",
  "Robotic process automation|RPA", "UiPath|UI Path", "Automation Anywhere",
  "Power Automate|Microsoft Flow", "Blue Prism", "Selenium", "Playwright", "Cypress",
  "Postman", "JUnit", "pytest", "Jest", "Unit testing|Unit tests", "Integration testing",
  "Software testing|QA testing", "Test automation|Automated testing", "Debugging",
  "Technical documentation|Documenting workflows", "Figma", "UI/UX|UX/UI|User experience|UX design|UI design",
  "User research", "Prototyping", "Accessibility|WCAG", "Jira", "Agile", "Scrum",
  "Communication|Communication skills", "Teamwork|Team collaboration", "Problem solving|Problem-solving",
  "Leadership", "Time management", "Critical thinking", "English proficiency|Fluent English",
  "Digital marketing", "SEO|Search engine optimization", "Google Analytics", "Content writing",
  "Salesforce", "CRM|Customer relationship management", "CAD|Computer-aided design", "AutoCAD",
  "SolidWorks", "Arduino", "Embedded systems", "Circuit design", "PCB design", "Verilog",
  "SAP", "Tally", "Financial modeling", "Accounting",
];

function escapeRegex(text) {
  return text.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&");
}

function aliasPattern(aliases) {
  const words = aliases.sort((a, b) => b.length - a.length).map(escapeRegex);
  return new RegExp("(?<![\\p{L}\\p{N}_])(?:" + words.join("|") + ")(?![\\p{L}\\p{N}_])", "giu");
}

const go = { name: "Go", pattern: aliasPattern(["Golang", "Go programming", "Go language"]) };
const commonSkills = skillList.map((entry) => {
  const aliases = entry.split("|");
  return { name: aliases[0], pattern: aliasPattern(aliases) };
}).concat(go);

const preferred = /\b(?:preferred|nice[- ]to[- ]have|desirable|bonus(?: points)?|advantage|a plus|good[- ]to[- ]have|optional)\b/i;
const required = /\b(?:required|mandatory|must[- ]have|essential|minimum)\b/i;
const skillsHeading = /^(?:(?:required|preferred|core|technical|desired|mandatory|essential|key|relevant)\s+)*(?:skills(?: and tools)?|skill set|tech stack|technologies|tools(?: and technologies)?)$/i;
const headingPattern = /\b(?:qualifications?|requirements?|what you(?:'ll| will) do|responsibilities|about (?:us|the role)|benefits|eligibility|job details|location|duration|graduation|pass[- ]?out year|batch|good[- ]to[- ]have|nice[- ]to[- ]have|must[- ]have|preferred|bonus(?: points)?)\b/i;
const bullet = /^(?:[•●○▪◦‣*–—]\s*|-\s+|\(?\d{1,2}[.)]\s+)/;
const trimBullet = (line) => line.trim().replace(bullet, "").trim();
const clean = (text) => text.normalize("NFKC").replace(/\r\n?/g, "\n").replace(/[’‘]/g, "'").replace(/[‑–—]/g, " – ").replace(/[^\S\n]+/g, " ");
const abbreviations = /\b(?:e\.g|i\.e|B\.Tech|M\.Tech|B\.E|M\.E|B\.Sc|M\.Sc|B\.Com|M\.Com)\.$/i;

function clauses(text) {
  return clean(text).split(/\n+/).flatMap((line) => {
    const parts = trimBullet(line).split(/(?<=[!?;])\s+|(?<=\.)\s+(?=[A-Z])/);
    const joined = [];
    for (const part of parts) {
      if (joined.length && abbreviations.test(joined.at(-1))) joined[joined.length - 1] += " " + part;
      else joined.push(part);
    }
    return joined.map((part) => part.trim()).filter(Boolean);
  });
}

function excerpt(text, index = 0, length = 150) {
  if (text.length <= length) return text;
  const start = Math.max(0, Math.min(index - 38, text.length - length));
  const end = start + length;
  return (start ? "…" : "") + text.slice(start, end).trim() + (end < text.length ? "…" : "");
}

function negated(text, start, end) {
  const before = text.slice(0, start).split(/[,.;!?:]|\b(?:but|however|and having)\b/i).at(-1).trim();
  const after = text.slice(end);
  return /\b(?:no|without|lack(?:s|ing)?|not (?:yet |currently )?(?:using|used|familiar with|experienced in|proficient in|skilled in|needed|required)|never (?:used|worked with))\b.{0,32}$/i.test(before)
    || /^\s*(?:(?:is|are)\s+)?(?:not (?:yet |currently )?(?:required|needed|necessary)|(?:is\s+)?unnecessary)\b/i.test(after);
}

function mentions(text, skills) {
  const hits = [];
  for (const skill of skills) {
    const matches = [...text.matchAll(skill.pattern)];
    if (skill.name === "Go") {
      matches.push(...text.matchAll(/(?<![\p{L}\p{N}_])Go(?![\p{L}\p{N}_])(?=\s*(?:[,;/+)]|$|\b(?:developer|engineer|services?|and)\b))/gu));
    }
    for (const hit of matches) {
      if (skill.name === "Java" && /^\s*-\s*script\b/i.test(text.slice(hit.index + 4))) continue;
      if (negated(text, hit.index, hit.index + hit[0].length)) continue;
      hits.push({ skill, index: hit.index, end: hit.index + hit[0].length });
    }
  }
  return hits.filter((hit) => !hits.some((other) => other.index <= hit.index && other.end >= hit.end && other.end - other.index > hit.end - hit.index))
    .sort((a, b) => a.index - b.index);
}

function skillCandidates(line) {
  return line.split(/\s*(?:[,;|•]|\band\b)\s*|(?:\s+\/\s+|(?<=\p{L})\/(?=\p{L}))/iu)
    .map((part) => part.replace(/^(?:experience (?:with|in)|knowledge of|familiarity with|proficiency in)\s+/i, "")
      .replace(/\s*\((?:preferred|required|optional|nice to have)\)\s*$/i, "").replace(/[.;]+$/, "").trim())
    .filter((part) => /^[\p{L}.][\p{L}\p{N} .+#&/-]{0,34}$/u.test(part)
      && part.split(/\s+/).length <= 4
      && (/[A-Z]/.test(part) || /\s/.test(part))
      && !/^(?:and|or|plus|other|strong|good|basic|solid|currently|ability|good to have|nice to have|preferred|required|optional|none|n\/a|not|experience|any)\b/i.test(part)
      && !/\b(?:experience|of|with|is|are|degree|years?|batch|students?|graduates?|pursuing|preferred|required|optional)\b/i.test(part));
}

function requirementType(line, hit, section) {
  const suffix = line.slice(hit.end);
  const qualifier = suffix.match(/^\s*\(([^)]*)\)/)?.[1];
  if (qualifier && preferred.test(qualifier)) return "preferred";
  if (qualifier && required.test(qualifier)) return "core";
  const explicit = line.match(/^([^:]{1,65}):\s*/);
  if (explicit && hit.index >= explicit[0].length) {
    if (preferred.test(explicit[1])) return "preferred";
    if (required.test(explicit[1])) return "core";
  }
  const local = line.slice(0, hit.index).split(/;\s*|\b(?:but|while|whereas)\b/i).at(-1);
  const after = suffix.split(/[,;]|\b(?:but|while|whereas)\b/i)[0];
  const phrased = local + " " + after;
  if (required.test(phrased)) return "core";
  if (preferred.test(phrased) || /\b(?:is|are)\s+(?:a\s+)?plus\b/i.test(after)) return "preferred";
  return section;
}

function getRequirements(lines) {
  const entries = new Map();
  let section = "core";
  let inSkillList = false;
  for (const line of lines) {
    const heading = (line.match(/^([^:]{1,55}):/)?.[1] ?? line.replace(/:$/, "")).trim();
    const isSkillHeading = skillsHeading.test(heading);
    const hasInlineHeading = heading.length < line.length && line[heading.length] === ":";
    const isSection = isSkillHeading || (headingPattern.test(heading) && (hasInlineHeading || line.length < 37));
    if (isSection) {
      section = preferred.test(heading) ? "preferred" : "core";
      inSkillList = isSkillHeading;
    }
    const list = hasInlineHeading ? line.slice(heading.length + 1).trim() : line;
    const canAddCustom = (isSkillHeading && hasInlineHeading) || (inSkillList && !isSection && !hasInlineHeading);
    const custom = canAddCustom
      ? skillCandidates(list).filter((part) => !mentions(part, commonSkills).length)
        .map((name) => ({ name, pattern: aliasPattern([name]) }))
      : [];
    const fullList = commonSkills.concat(custom);
    for (const hit of mentions(line, fullList)) {
      const name = hit.skill.name;
      const type = requirementType(line, hit, section);
      const key = name.toLowerCase();
      if (!entries.has(key) || (entries.get(key).type === "preferred" && type === "core")) {
        entries.set(key, { ...hit.skill, type, weight: type === "core" ? 2 : 1, jobEvidence: excerpt(line, hit.index) });
      }
    }
  }
  return [...entries.values()];
}

const graduationPattern = /\b(?:graduat(?:ion|ing|es?|ed)|batch|pass(?:ing|ed)?[- ]?out|class of|expected(?: to graduate)?)\b/i;
const degreeDefinitions = [
  [/\b(?:b\.?\s?tech|b\.\s?e|b\.?\s?sc|b\.?\s?ca|b\.?\s?com|b\.\s?a|b\.?\s?b\.?\s?a|bachelor(?:'s)?|undergraduate)\b/i, /\b(?:BE|BA|BS)\b/],
  [/\b(?:m\.?\s?tech|m\.\s?e|m\.?\s?sc|m\.?\s?ca|m\.?\s?com|m\.?\s?b\.?\s?a|master(?:'s)?|postgraduate)\b/i, /\b(?:ME|MA|MS)(?=\s+(?:in\b|degree\b)|\s*[,/|]|\s*$)/],
  [/\b(?:doctorate|ph\.?d)\b/i],
  [/\bdiploma\b/i],
];
const identifiesDegree = (patterns, line) => patterns.some((pattern) => pattern.test(line));
const majorDefinitions = [
  /\b(?:computer science(?: and engineering)?|cse|bsc cs)\b/i,
  /\b(?:information technology|b[. ]?sc[. ]+it|b[. ]?tech[. ]+it|(?:cse|ece|cs)\s*[/,&]\s*it)\b/i,
  /\b(?:electronics(?: and communication)?|ece|entc)\b/i,
  /\b(?:electrical engineering|eee)\b/i,
  /\b(?:mechanical(?: engineering)?|mech)\b/i,
  /\b(?:data science|artificial intelligence|ai and (?:ml|machine learning)|aiml)\b/i,
  /\b(?:computer applications|bca|mca)\b/i,
  /\b(?:commerce|accounting|finance)\b/i,
];
const durationPattern = /\b(?:duration|(?:\d+|one|two|three|four|five|six|eight|nine|ten|twelve)(?:\s*(?:-|–|to)\s*\d+)?\s*[- ]?\s*(?:months?|weeks?)\b)/i;
const locationPattern = /\b(?:location|remote|on[- ]?site|work from (?:home|office)|hybrid|in[- ]person|relocat(?:e|ion)|based in)\b/i;
const availabilityPattern = /\b(?:availability|available (?:to|for|from|immediately)|start(?:ing)? (?:date|from|in|immediately)|join(?:ing)? (?:date|from|in|immediately)|immediate joiners?|full[- ]time availability|hours? per week)\b/i;
const authorizationPattern = /\b(?:work authori[sz]ation|authori[sz]ed to work|right to work|eligible to work|visa|citizens(?:hip)?|passport|work permit|sponsor(?:ship)?)\b/i;
const studentPattern = /\b(?:current(?:ly)? (?:a |an )?(?:student|enrolled|pursuing)|pursuing (?:a |an )?(?:degree|bachelor|master|b\.?tech|m\.?tech)|(?:final|pre[- ]?final|second|third|fourth)[- ]year|(?:students?|undergraduates?) only|fresher(?:s)?(?: are)? (?:eligible|welcome|only)|(?:only|open to) (?:freshers|students))\b/i;
const gradePattern = /\b(?:cgpa|gpa|aggregate marks|academic percentage|minimum marks|minimum (?:of )?\d{2}\s*%|at least \d{2}\s*%)\b|\b(?:minimum (?:of )?|at least )\d{2}\s*%/i;
const experiencePattern = /\b(?:\d+\+?(?:\s*(?:[-–]|to)\s*\d+)?\s*(?:\+|or more)?\s*(?:years?|yrs?|months?)(?:['’])?(?:\s+of)?\s+(?:\w+\s+){0,3}experience|experience\s*:\s*(?:\d+|freshers?|none|no experience)|no (?:prior )?experience (?:needed|required))\b/i;
const backlogPattern = /\b(?:backlogs?|arrears?|active kt)\b/i;
const yearsIn = (text) => [...new Set(text.match(/\b20(?:1[5-9]|[2-9]\d)\b/g) ?? [])];

function parseGrade(text) {
  const rating = text.match(/\b(cgpa|gpa)\s*(?::|of|at least|minimum|>=)?\s*(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?/i)
    ?? text.match(/\b(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?\s*(cgpa|gpa)\b/i);
  if (rating) {
    const unitFirst = /^\D/.test(rating[1]);
    return unitFirst ? { unit: rating[1].toLowerCase(), value: Number(rating[2]), scale: rating[3] }
      : { unit: rating[3].toLowerCase(), value: Number(rating[1]), scale: rating[2] };
  }
  const percent = text.match(/\b(\d{2,3}(?:\.\d+)?)\s*%/);
  return percent ? { unit: "percent", value: Number(percent[1]), scale: "100" } : null;
}

function gradeEvidence(line, resumeLines) {
  const target = parseGrade(line);
  if (!target || preferred.test(line) || !/\b(?:minimum|min\.?|at least|required|above|or higher|and above|or more)\b|>=|\d(?:\.\d+)?\s*\+/i.test(line)) return {};
  for (const candidate of resumeLines) {
    if (!gradePattern.test(candidate) && !/\b(?:marks|grade|aggregate|percentage)\b/i.test(candidate)) continue;
    const grade = parseGrade(candidate);
    if (grade?.unit !== target.unit || grade.scale !== target.scale) continue;
    const exclusive = /\b(?:above|greater than|more than)\s+\d/i.test(line);
    return { status: (exclusive ? grade.value > target.value : grade.value >= target.value) ? "found" : "mismatch", evidence: candidate };
  }
  return {};
}

function graduationEvidence(line, resumeLines) {
  const target = yearsIn(line);
  const explicit = resumeLines.find((candidate) => graduationPattern.test(candidate) && yearsIn(candidate).length);
  const dateRange = /\b20\d\d\s*(?:to|–|-)\s*(20\d\d)\b/i;
  const evidence = explicit ?? resumeLines.find((candidate) => degreeDefinitions.some((patterns) => identifiesDegree(patterns, candidate)) && dateRange.test(candidate));
  if (!evidence || !target.length) return {};
  const values = explicit ? yearsIn(evidence) : [evidence.match(dateRange)[1]];
  const anyOverlap = values.some((year) => target.includes(year));
  const isRange = target.length === 2 && /\b20\d\d\s*(?:to|–|-)\s*20\d\d\b/i.test(line);
  const inRange = isRange && values.some((year) => year >= target[0] && year <= target[1]);
  if (anyOverlap || inRange) return { status: "found", evidence };
  if (!explicit || values.length !== 1 || target.length !== 1 || /\b(?:after|before|earlier|later|from|onwards|since|except)\b/i.test(line)) return { evidence };
  return { status: "mismatch", evidence };
}

function degreeEvidence(line, resumeLines) {
  const degrees = degreeDefinitions.filter((patterns) => identifiesDegree(patterns, line));
  const majors = majorDefinitions.filter((pattern) => pattern.test(line));
  for (const candidate of resumeLines) {
    if (degrees.length && !degrees.some((patterns) => identifiesDegree(patterns, candidate))) continue;
    if (majors.length && !majors.some((pattern) => pattern.test(candidate))) continue;
    if (degrees.length || majors.length) return { status: "found", evidence: candidate };
  }
  return {};
}

function eligibilityFor(jobLines, resumeLines) {
  const items = [];
  const seen = new Set();
  function add(label, line, result = {}) {
    const key = label + line.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    if (seen.has(key)) return;
    seen.add(key);
    items.push({
      label, requirement: excerpt(line, 0, 240),
      status: result.status === "mismatch" && preferred.test(line) ? "review" : result.status ?? "review",
      evidence: result.evidence ? excerpt(result.evidence) : "",
    });
  }
  for (const line of jobLines) {
    const isExperience = experiencePattern.test(line);
    const locationLine = locationPattern.test(line);
    if (graduationPattern.test(line) && yearsIn(line).length) add("Graduation batch", line, graduationEvidence(line, resumeLines));
    if (degreeDefinitions.some((patterns) => identifiesDegree(patterns, line))) add("Degree or field", line, degreeEvidence(line, resumeLines));
    if (studentPattern.test(line)) add("Student status", line);
    if (gradePattern.test(line)) add("Minimum grades", line, gradeEvidence(line, resumeLines));
    if (backlogPattern.test(line)) add("Academic backlogs", line);
    if (isExperience) add("Experience", line);
    if (locationLine) add("Location or work mode", line);
    if (durationPattern.test(line) && !isExperience) add("Duration", line);
    if (availabilityPattern.test(line)) add("Start date or availability", line);
    if (authorizationPattern.test(line)) add("Passport or work authorization", line);
  }
  return items;
}

const projectHeading = /^(?:(?:selected|relevant|academic|personal|technical|key|featured|software|college|university|major|capstone|notable|professional|independent|hackathon|research|github|portfolio)\s+)*(?:projects?|project (?:experience|work)|portfolio)(?:\s+(?:and|&|\|)\s+(?:projects?|portfolio|research))?$/i;
const sectionEnd = /^(?:(?:technical|professional|core|relevant|key|work|industry|internship|volunteer|research|academic|educational|extra[- ]curricular)\s+)*(?:education|coursework|skills(?: and tools)?|skill set|experience|employment(?: history)?|achievements(?: and awards)?|awards(?: and honors)?|honors(?: and awards)?|certifications?(?: and courses)?|training|publications|languages|interests|hobbies|profiles|contact|references|activities|summary|objective|about me|responsibilities|positions of responsibility|leadership(?: and activities)?)\b(?=\s*(?::|$))/i;
const actionStart = /^(?:built|developed|implemented|designed|created|worked|added|made|trained|deployed|wrote|used|using|leveraged|integrated|improved|optimized|automated|managed|collaborated|conducted|analy[sz]ed|led|researched|contributed|responsible|achieved|reduced|increased|enabled|this|a web|an app|a full|technologies|tools|tech stack|skills|features|description|github|demo|link|https?:)\b/i;

function projectTitle(line) {
  const lead = line.split(/\s*(?:\||•)\s*|\s+(?:–|[-:])\s+(?=[\p{L}])|:\s+/u)[0].trim();
  if (!lead || lead.length > 95 || lead.split(/\s+/).length > 12 || /[.!?]$/.test(lead) || !/\p{L}/u.test(lead)) return "";
  if (actionStart.test(lead)) return "";
  return lead;
}

function projectsIn(text) {
  const projects = [];
  let section = false;
  let current = null;
  let blankLine = false;
  for (const raw of clean(text).split("\n")) {
    const line = trimBullet(raw);
    if (!line) {
      blankLine = true;
      continue;
    }
    const [heading] = line.split(":");
    if (projectHeading.test(heading.trim()) && (heading === line || /^projects?\b/i.test(heading) || heading.length < 30)) {
      section = true;
      current = null;
      const title = projectTitle(line.slice(heading.length + 1));
      if (title) {
        current = { title, lines: [line.slice(heading.length + 1).trim()] };
        projects.push(current);
      }
      blankLine = true;
      continue;
    }
    if (sectionEnd.test(line)) {
      section = false;
      current = null;
    }
    const explicitProject = line.match(/^project\s*(?:#?\d+\s*[:–-]\s*|:\s+)(.+)$/i);
    const content = explicitProject?.[1] ?? line;
    if (!section && !explicitProject) {
      if (current && (actionStart.test(content) || bullet.test(raw.trim()))) current.lines.push(content);
      else current = null;
      continue;
    }
    const title = projectTitle(content);
    const labeled = /[|•]|\s[–-]\s|:\s/.test(content);
    const looksLikeTitle = explicitProject || !current || labeled || blankLine
      || (/^\p{Lu}/u.test(content) && content.split(/\s+/).length <= 7);
    if (title && looksLikeTitle) {
      current = { title, lines: [content] };
      projects.push(current);
    } else if (current) {
      current.lines.push(content);
    }
    blankLine = false;
  }
  return projects;
}

function matchedProjects(resume, requirements, catalog) {
  const scored = projectsIn(resume).map((project, order) => {
    const names = new Set();
    for (const line of project.lines) {
      for (const { skill } of mentions(line, catalog)) names.add(skill.name);
    }
    const matched = requirements.filter(({ name }) => names.has(name));
    return {
      title: project.title,
      matches: matched.map(({ name }) => name),
      weight: matched.reduce((sum, { weight }) => sum + weight, 0),
      evidence: project.lines.filter((line) => line !== project.title).slice(0, 3).map((line) => excerpt(line, 0, 175)),
      order,
    };
  }).sort((a, b) => b.weight - a.weight || b.matches.length - a.matches.length || a.order - b.order);
  const unique = new Map();
  for (const project of scored) {
    const key = project.title.toLowerCase().trim();
    if (!unique.has(key)) unique.set(key, project);
  }
  return [...unique.values()].slice(0, 3);
}

export function compare(job, resume) {
  const jobLines = clauses(job);
  const resumeLines = clauses(resume);
  const requirements = getRequirements(jobLines);
  const customSkills = requirements.filter(({ name }) => !commonSkills.some((skill) => skill.name === name));
  const catalog = commonSkills.concat(customSkills);
  const resumeEvidence = new Map();
  for (const line of resumeLines) {
    for (const hit of mentions(line, catalog)) {
      if (!resumeEvidence.has(hit.skill.name)) resumeEvidence.set(hit.skill.name, excerpt(line, hit.index));
    }
  }
  const skills = requirements.map(({ name, type, weight, jobEvidence }) => ({
    name, type, weight, jobEvidence, resumeEvidence: resumeEvidence.get(name) ?? "",
  }));
  const total = skills.reduce((sum, { weight }) => sum + weight, 0);
  const earned = skills.reduce((sum, skill) => sum + (skill.resumeEvidence ? skill.weight : 0), 0);
  return {
    score: total ? Math.round(100 * earned / total) : null,
    skills,
    eligibility: eligibilityFor(jobLines, resumeLines),
    projects: matchedProjects(resume, requirements, catalog),
  };
}
