# Feasibility-Oriented Metamodel Website

Static HTML/CSS/JS site for the interactive feasibility-oriented metamodel and case-study instances of the paper
*A CTI Metamodel for Intelligence-driven and Infrastructure-aware Feasibility Evaluation* (Computers & Security, revised version).

## Local preview

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`.

## Pages

- `/` interactive metamodel (core, organization, infrastructure, and cyber threat sub-metamodels)
- `/cases/` case-study suite (coverage matrix, negative variants)
- `/cases/cs1/` … `/cases/cs5/` case-study instances

## Sources

- **Main metamodel** (`metamodel.js`): entities, relationships, cardinalities, and generalizations from the paper's
  metamodel figures (core, organization, infrastructure, accounts and security controls, cyber threat, campaign, vulnerability).
  Information classes and possible sources of information come from the Supplementary Material (Table S1).
- **Case studies** (`cases/csN/case-data.js`): instances parsed from the Supplementary Material figures
  (`figures/case_studies/csN.tex`), precondition/outcome tables from Section S4, and descriptions, coverage matrix,
  and negative variants from Section 4.3 of the paper. Every case-study relationship is checked against the metamodel,
  taking generalizations into account (e.g., `hostsResource` towards an `ApplicationInstance`, which is a `Code`, which is a `Resource`).

## Current counts

- Main metamodel: 43 entities (16 generic a priori, 16 instance specific, 11 a posteriori), 65 relationships, 8 generalizations; 20 entities in the core metamodel
- CS1: 41 entities, 50 relationships, 5 threat steps
- CS2: 42 entities, 57 relationships, 5 threat steps
- CS3: 35 entities, 45 relationships, 5 threat steps
- CS4: 43 entities, 58 relationships, 4 threat steps
- CS5: 49 entities, 62 relationships, 7 threat steps

## Interaction

Graphs are draggable. **Save layout** stores positions in local browser storage; **Reset layout** restores the generated layout.
On the main page, hollow-triangle arrows are UML generalizations, and **Core metamodel only** filters the core.
On case-study pages, threat-step borders show the feasibility outcome (feasible, not feasible, undetermined, adversary-side)
in either the original instance or the negative variant; clicking a threat step shows its precondition and satisfying entities.
