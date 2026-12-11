const CLASS_COLORS = {
  "generic-a-priori": "#ff4d5e",
  "instance-specific": "#3b82f6",
  "a-posteriori": "#facc15"
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const OUTCOME = {
  "feasible": { label: "Feasible", symbol: "✓", color: "#22c55e" },
  "not-feasible": { label: "Not feasible", symbol: "✗", color: "#ef4444" },
  "undetermined": { label: "Undetermined", symbol: "?", color: "#f59e0b" },
  "adversary-side": { label: "Adversary-side (no precondition on the defended environment)", symbol: "—", color: "#94a3b8" }
};

// Association classes: a dashed line from the class to the midpoint of the association it qualifies.
function addAssociationClasses(graph) {
  graph.edges("[associationClass]").forEach((edge) => {
    const anchor = graph.add({ group: "nodes", data: { id: `anchor-${edge.id()}`, kind: "anchor", edge: edge.id() }, position: edge.midpoint() });
    graph.add({ group: "edges", data: { id: `aclink-${edge.id()}`, kind: "association-link", source: edge.data("associationClass"), target: anchor.id() } });
  });
  let pending = false;
  graph.on("position", "node", (event) => {
    if (event.target.data("kind") === "anchor" || pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; syncAnchors(graph); });
  });
  syncAnchors(graph);
}

function syncAnchors(graph) {
  graph.nodes('[kind = "anchor"]').forEach((anchor) => {
    const edge = graph.getElementById(anchor.data("edge"));
    if (edge.nonempty()) anchor.position(edge.midpoint());
  });
}

const ASSOCIATION_STYLES = [
  { selector: 'node[kind = "anchor"]', style: { width: 1, height: 1, opacity: 0, label: "", events: "no", "border-width": 0 } },
  { selector: 'edge[kind = "association-link"]', style: { "line-style": "dashed", "target-arrow-shape": "none", label: "", "source-label": "", "target-label": "", width: 1.5, "curve-style": "straight", events: "no", "line-color": "rgba(233, 241, 251, 0.75)" } },
  { selector: 'node[kind = "association-class"]', style: { label: "data(displayName)", "border-style": "solid", "border-width": 3, "text-justification": "left" } }
];

let currentScenario = "original";
let VIEW_LABELS = { original: "Original instance", variant: "Negative variant", originalShort: "Orig.", variantShort: "Var." };

function renderBadgeList(items) {
  if (!items || !items.length) return "";
  return items.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
}

function initCaseImplementation(caseData) {
  const m = caseData.metadata || {};
  VIEW_LABELS = {
    original: m.originalLabel || "Original instance", variant: m.variantLabel || "Negative variant",
    originalShort: m.originalShort || "Orig.", variantShort: m.variantShort || "Var."
  };
  const graphElement = document.getElementById("caseGraph");
  ensureCaseGraphSize(graphElement);

  const title = document.getElementById("caseTitle");
  const subtitle = document.getElementById("caseSubtitle");
  const stats = document.getElementById("caseStats");

  if (title) title.textContent = caseData.metadata.title;
  if (subtitle) subtitle.textContent = caseData.metadata.subtitle || caseData.metadata.description;
  if (stats) stats.textContent = `${caseData.nodes.length} entities and ${caseData.edges.length} relationships.`;

  const savedLayoutKey = `feasibility-metamodel:${caseData.metadata.id}:layout:v3`;
  caseData.nodes.forEach((node) => {
    node.data.displayLabel = `${node.data.name}\n‹${node.data.metamodelEntity}›`;
  });
  const saved = loadSavedLayout(savedLayoutKey);
  if (saved) {
    caseData.nodes.forEach((node) => {
      if (saved[node.data.id]) node.position = saved[node.data.id];
    });
  }

  const cy = cytoscape({
    container: graphElement,
    elements: [...caseData.nodes, ...caseData.edges],
    minZoom: 0.12,
    maxZoom: 3,
    wheelSensitivity: 0.18,
    autoungrabify: false,
    autolock: false,
    style: [
      {
        selector: "node",
        style: {
          label: "data(displayLabel)",
          shape: "rectangle",
          width: "label",
          height: "label",
          "padding-left": "16px",
          "padding-right": "16px",
          "padding-top": "10px",
          "padding-bottom": "10px",
          "min-width": "110px",
          "min-height": "40px",
          "background-color": "#1f2937",
          "border-width": 6,
          "border-style": "double",
          "border-color": "rgba(233, 241, 251, 0.95)",
          color: "#e9f1fb",
          "font-weight": 780,
          "font-size": "12px",
          "text-valign": "center",
          "text-halign": "center",
          "text-wrap": "wrap",
          "text-max-width": "135px",
          "text-outline-width": 0
        }
      },
      {
        selector: 'node[informationClass = "generic-a-priori"]',
        style: { "background-color": CLASS_COLORS["generic-a-priori"] }
      },
      {
        selector: 'node[informationClass = "instance-specific"]',
        style: { "background-color": CLASS_COLORS["instance-specific"] }
      },
      {
        selector: 'node[informationClass = "a-posteriori"]',
        style: { "background-color": CLASS_COLORS["a-posteriori"], color: "#111827" }
      },
      {
        selector: "edge",
        style: {
          label: "data(label)",
          width: 2,
          "line-color": "rgba(173, 194, 217, 0.58)",
          "target-arrow-color": "rgba(173, 194, 217, 0.72)",
          "target-arrow-shape": "vee",
          "curve-style": "bezier",
          "font-size": "10px",
          "source-text-offset": 22,
          "target-text-offset": 22,
          "source-text-margin-y": -8,
          "target-text-margin-y": -8,
          color: "#e9f1fb",
          "text-background-color": "#07111f",
          "text-background-opacity": 0.92,
          "text-background-padding": "3px",
          "text-rotation": "autorotate",
          "source-text-rotation": "autorotate",
          "target-text-rotation": "autorotate"
        }
      },
      { selector: "edge[?inferred]", style: { "line-style": "dashed" } },
      { selector: "node.outcome-feasible", style: { "border-color": OUTCOME["feasible"].color, "border-width": 8 } },
      { selector: "node.outcome-not-feasible", style: { "border-color": OUTCOME["not-feasible"].color, "border-width": 8 } },
      { selector: "node.outcome-undetermined", style: { "border-color": OUTCOME["undetermined"].color, "border-width": 8 } },
      { selector: "node.outcome-adversary-side", style: { "border-color": OUTCOME["adversary-side"].color, "border-width": 8, "border-style": "dashed" } },
      {
        selector: ".selected",
        style: {
          "border-color": "#4cc9f0",
          "line-color": "#4cc9f0",
          "target-arrow-color": "#4cc9f0",
          "z-index": 999
        }
      },
      { selector: ".faded", style: { opacity: 0.14 } },
      { selector: ".neighbor", style: { opacity: 1 } },
      ...ASSOCIATION_STYLES.filter((s) => !s.selector.includes("association-class"))
    ],
    layout: { name: "preset", fit: true, padding: 80, animate: false }
  });

  cy.ready(() => {
    addAssociationClasses(cy);
    cy.resize();
    cy.fit(cy.elements(), 80);
    applyScenario(cy, currentScenario);
    renderEmptyCaseDetails(caseData, cy);
  });

  document.querySelectorAll('input[name="scenario"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      currentScenario = radio.value;
      applyScenario(cy, currentScenario);
      const selected = cy.$(".selected");
      if (selected.length && selected.isNode()) renderCaseEntity(selected.data());
      else renderEmptyCaseDetails(caseData, cy);
    });
  });

  requestAnimationFrame(() => {
    ensureCaseGraphSize(graphElement);
    cy.resize();
    cy.fit(cy.elements(), 80);
  });

  window.addEventListener("resize", debounce(() => {
    ensureCaseGraphSize(graphElement);
    cy.resize();
    cy.fit(cy.elements(), 80);
  }, 120));

  cy.on("tap", "node", (event) => {
    const node = event.target;
    clearSelection(cy);
    const neighborhood = node.closedNeighborhood();
    cy.elements().not(neighborhood).addClass("faded");
    neighborhood.addClass("neighbor");
    node.addClass("selected");
    renderCaseEntity(node.data());
  });

  cy.on("tap", "edge", (event) => {
    const edge = event.target;
    clearSelection(cy);
    edge.addClass("selected");
    edge.source().addClass("neighbor");
    edge.target().addClass("neighbor");
    cy.elements().not(edge).not(edge.source()).not(edge.target()).addClass("faded");
    renderCaseRelation(edge.data());
  });

  cy.on("tap", (event) => {
    if (event.target === cy) {
      clearSelection(cy);
      renderEmptyCaseDetails(caseData, cy);
    }
  });

  document.getElementById("caseFitButton")?.addEventListener("click", () => cy.fit(cy.elements(), 80));
  document.getElementById("caseResetSelectionButton")?.addEventListener("click", () => {
    clearSelection(cy);
    renderEmptyCaseDetails(caseData, cy);
  });
  document.getElementById("caseSaveLayoutButton")?.addEventListener("click", () => {
    saveLayout(savedLayoutKey, cy);
    flashNotice("Layout saved in this browser.");
  });
  document.getElementById("caseResetLayoutButton")?.addEventListener("click", () => {
    localStorage.removeItem(savedLayoutKey);
    location.reload();
  });
}

function clearSelection(cy) {
  cy.elements().removeClass("selected faded neighbor");
}

function applyScenario(cy, scenario) {
  cy.nodes('[metamodelEntity = "ThreatStep"]').forEach((node) => {
    Object.keys(OUTCOME).forEach((key) => node.removeClass(`outcome-${key}`));
    const f = node.data("feasibility");
    if (f) node.addClass(`outcome-${f[scenario]}`);
  });
}

function outcomeCell(value) {
  const o = OUTCOME[value] || { symbol: value, color: "#94a3b8", label: value };
  return `<span class="outcome-pill" style="--outcome:${o.color}" title="${escapeHtml(o.label)}">${escapeHtml(o.symbol)}</span>`;
}

function renderStepsTable(steps) {
  if (!steps || !steps.length) return "";
  return `
    <h3>Threat steps and feasibility</h3>
    <div class="steps-table-wrap"><table class="steps-table">
      <thead><tr><th>Step</th><th>Technique</th><th>Precondition</th><th>${escapeHtml(VIEW_LABELS.originalShort)}</th><th>${escapeHtml(VIEW_LABELS.variantShort)}</th></tr></thead>
      <tbody>${steps.map((s) => `<tr><td>${escapeHtml(s.step)}</td><td><a href="https://attack.mitre.org/techniques/${escapeHtml(s.technique.replace(".", "/"))}/" target="_blank" rel="noopener">${escapeHtml(s.technique)}</a></td><td>${escapeHtml(s.precondition)}<small>Satisfying entities: ${escapeHtml(s.satisfyingEntities)}</small></td><td>${outcomeCell(s.original)}</td><td>${outcomeCell(s.variant)}</td></tr>`).join("")}</tbody>
    </table></div>
    <p class="muted small-note">✓ feasible · ✗ not feasible · ? undetermined · — adversary-side step. A step whose dependencies name an earlier step inherits its outcome when the earlier step is not feasible or undetermined. Dashed relationships are inferred from the matches of feasible steps.</p>`;
}

function renderVariant(variant) {
  if (!variant) return "";
  return `
    <h3>${escapeHtml(VIEW_LABELS.variant)}</h3>
    <dl>
      <dt>Change</dt><dd>${escapeHtml(variant.description)}</dd>
      <dt>Affected step</dt><dd>${escapeHtml(variant.affectedStep)}</dd>
      <dt>Outcome</dt><dd>${escapeHtml(variant.outcome)}${variant.changedSteps ? ` (${variant.changedSteps} steps change outcome)` : ""}</dd>
      <dt>Explanation</dt><dd>${escapeHtml(variant.explanation)}</dd>
    </dl>`;
}

function renderReferences(refs) {
  if (!refs || !refs.length) return "";
  return `<h3>References</h3><ul>${refs.map((r) => `<li><a href="${escapeHtml(r)}" target="_blank" rel="noopener">${escapeHtml(r)}</a></li>`).join("")}</ul>`;
}

function renderEmptyCaseDetails(caseData, cy) {
  document.getElementById("caseDetails").innerHTML = `
    <h2>${escapeHtml(caseData.metadata.shortTitle || "Case implementation")}</h2>
    <p>${escapeHtml(caseData.metadata.description)}</p>
    ${renderReferences(caseData.metadata.references)}
    ${renderVariant(caseData.metadata.variant)}
    ${renderStepsTable(caseData.metadata.steps)}
    <dl>
      <dt>Instance source</dt>
      <dd>${escapeHtml(caseData.metadata.source)}</dd>
      <dt>Entities</dt>
      <dd>${cy.nodes().filter((n) => n.data("kind") !== "anchor").length}</dd>
      <dt>Relationships</dt>
      <dd>${cy.edges().filter((e) => e.data("kind") !== "association-link").length}</dd>
      ${(caseData.metadata.determinants || []).length ? `<dt>Determinants</dt>
      <dd class="case-chip-row">${renderBadgeList(caseData.metadata.determinants)}</dd>` : ""}
      ${(caseData.metadata.patterns || []).length ? `<dt>Interaction patterns</dt>
      <dd class="case-chip-row">${renderBadgeList(caseData.metadata.patterns)}</dd>` : ""}
    </dl>
    <h3>Interaction</h3>
    <p class="muted">Drag entities to adjust the implementation view. Use “Save layout” to persist your layout in this browser.</p>
  `;
}

function renderCaseEntity(data) {
  document.getElementById("caseDetails").innerHTML = `
    <h2>${escapeHtml(data.label || data.name)}</h2>
    <div class="badge-row">
      <span class="badge ${escapeHtml(data.informationClass)}">${escapeHtml(data.informationClassLabel)}</span>
      <span class="badge submodel-badge ${escapeHtml(data.submetamodel)}">${escapeHtml(data.submetamodelLabel)}</span>
    </div>
    <dl>
      <dt>Metamodel entity</dt><dd>${escapeHtml(data.metamodelEntity)}</dd>
      <dt>Sub-metamodel</dt><dd>${escapeHtml(data.submetamodelLabel)}</dd>
      <dt>Information class</dt><dd>${escapeHtml(data.informationClassLabel)}</dd>
    </dl>
    ${renderStepFeasibility(data)}
    ${data.attributes && data.attributes.length ? `<h3>Attributes</h3><ul>${data.attributes.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>` : ""}
    <h3>Description</h3>
    <p>${escapeHtml(data.description)}</p>
    <h3>Possible sources of information</h3>
    <ul>${(data.possibleSourcesOfInformation || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
    ${renderCaseRelationList("Outgoing relationships", data.outgoingRelations, "outgoing")}
    ${renderCaseRelationList("Incoming relationships", data.incomingRelations, "incoming")}
  `;
}

function renderStepFeasibility(data) {
  const f = data.feasibility;
  if (!f) return "";
  return `
    <h3>Feasibility</h3>
    <dl>
      <dt>Technique</dt><dd><a href="https://attack.mitre.org/techniques/${escapeHtml(f.technique.replace(".", "/"))}/" target="_blank" rel="noopener">${escapeHtml(f.technique)}</a></dd>
      <dt>Precondition (informal)</dt><dd>${escapeHtml(f.precondition)}</dd>
      <dt>Satisfying entities</dt><dd>${escapeHtml(f.satisfyingEntities)}</dd>
      <dt>${escapeHtml(VIEW_LABELS.original)}</dt><dd>${outcomeCell(f.original)} ${escapeHtml(OUTCOME[f.original].label)}</dd>
      <dt>${escapeHtml(VIEW_LABELS.variant)}</dt><dd>${outcomeCell(f.variant)} ${escapeHtml(OUTCOME[f.variant].label)}</dd>
    </dl>`;
}

function renderCaseRelation(data) {
  document.getElementById("caseDetails").innerHTML = `
    <h2>${escapeHtml(data.label)}</h2>
    <span class="badge relationship">Relationship</span>
    <p>${escapeHtml(data.description)}</p>
    <dl>
      <dt>Source</dt>
      <dd>${escapeHtml(data.sourceLabel)} <span class="cardinality-pill">${escapeHtml(data.sourceCardinality || "")}</span></dd>

      <dt>Source metamodel entity</dt>
      <dd>${escapeHtml(data.sourceMetamodelEntity || "")}</dd>

      <dt>Target</dt>
      <dd>${escapeHtml(data.targetLabel)} <span class="cardinality-pill">${escapeHtml(data.targetCardinality || "")}</span></dd>

      <dt>Target metamodel entity</dt>
      <dd>${escapeHtml(data.targetMetamodelEntity || "")}</dd>

      <dt>Metamodel relationship</dt>
      <dd>${escapeHtml(data.metamodelRelationship || "")}</dd>

      <dt>Metamodel cardinality</dt>
      <dd>${escapeHtml(data.cardinality || "No cardinality is stored for this relationship.")}</dd>

      <dt>Metamodel relationship match</dt>
      <dd>${data.matchedMetamodelRelationship === false ? "Not matched exactly in the current metamodel" : "Matched"}</dd>
    </dl>
  `;
}

function renderCaseRelationList(title, relationships, direction) {
  if (!relationships || !relationships.length) {
    return `<h3>${escapeHtml(title)}</h3><p class="muted">No ${escapeHtml(direction)} relationships.</p>`;
  }
  return `
    <h3>${escapeHtml(title)}</h3>
    <ul class="relation-list">
      ${relationships.map((rel) => {
        const text = direction === "outgoing" ? `${rel.label} → ${rel.targetLabel}` : `${rel.sourceLabel} → ${rel.label}`;
        const cardinality = `${rel.sourceCardinality || ""} → ${rel.targetCardinality || ""}`.trim();
        const match = rel.matchedMetamodelRelationship === false ? "Relationship not matched exactly in the current metamodel." : "";
        return `<li><span>${escapeHtml(text)}</span><small><strong>Cardinality:</strong> ${escapeHtml(cardinality || "not stored")}</small><small>${escapeHtml(rel.description)}</small>${match ? `<small>${escapeHtml(match)}</small>` : ""}</li>`;
      }).join("")}
    </ul>
  `;
}

function saveLayout(key, cy) {
  const positions = {};
  cy.nodes().forEach((node) => { if (node.data("kind") !== "anchor") positions[node.id()] = node.position(); });
  localStorage.setItem(key, JSON.stringify(positions));
}

function loadSavedLayout(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

function flashNotice(message) {
  const notice = document.getElementById("layoutNotice");
  if (!notice) return;
  notice.textContent = message;
  notice.classList.add("visible");
  setTimeout(() => notice.classList.remove("visible"), 1800);
}


function ensureCaseGraphSize(element) {
  if (!element) return;

  const width = element.clientWidth;
  const height = element.clientHeight;

  if (!height || height < 240) {
    element.style.minHeight = "640px";
    element.style.height = "640px";
  }

  if (!width || width < 320) {
    element.style.minWidth = "640px";
  }
}

function debounce(callback, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => callback.apply(this, args), delay);
  };
}
