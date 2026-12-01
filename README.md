# Feasibility-Oriented Metamodel Website

Static HTML/CSS/JS site for the interactive feasibility-oriented metamodel and case-study instances of the paper
*A CTI Metamodel for Intelligence-driven and Infrastructure-aware Feasibility Evaluation* (Computers & Security).

## Local preview

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`.

## Pages

- `/` interactive metamodel (core, organization, infrastructure, and cyber threat sub-metamodels)
- `/cases/` case-study suite (coverage matrix, negative variants)
- `/cases/cs1/` … `/cases/cs5/` case-study instances

## Data sources

This site is a browser for the metamodel and the case studies of the paper. It visualizes the results; it
does not compute them.

- **Metamodel**: entities, relationships, and multiplicities, as defined in the paper.
- **Case studies**: the instances, the preconditions of the threat steps, and their outcomes are parsed from the
  supplementary material for display.
- **Outcomes**: every outcome shown on the site, for both the original instances and the negative variants,  is computed by the feasibility evaluator of the Python package [feasibility-metamodel-python](https://github.com/ForgeCTI/feasibility-metamodel-python), which translates the preconditions into Cypher queries and evaluates them on the instance graph. The instances and the preconditions in `case_studies/` of that repository are the source of the tables in the supplementary material.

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
