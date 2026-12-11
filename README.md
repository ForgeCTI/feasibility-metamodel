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
- `/cases/` motivating example and case-study suite (coverage matrix, negative variants)
- `/cases/me/` motivating example of the paper (variants A and B)
- `/cases/cs1/` … `/cases/cs5/` case-study instances

## Data sources

This site is a browser for the metamodel and the case studies of the paper. It visualizes the results; it
does not compute them.

- **Metamodel**: entities, relationships, generalizations, multiplicities, and knowledge classes, one to one with the
  figures of Section 3 of the paper; information sources and attributes from Sections S2 and S2.1 of the supplementary material.
- **Motivating example and case studies**: the instances are those of `case_studies/` of the Python package, which follow
  the instance figures of the supplementary material (Sections S3 and S4); the informal preconditions and the variants
  are those of the paper (Tables 1 and 6) and of the supplementary material. Dashed relationships are inferred from the
  matches of feasible steps.
- **Outcomes**: every outcome shown on the site, for both the original instances and the negative variants,  is computed by the feasibility evaluator of the Python package [feasibility-metamodel-python](https://github.com/ForgeCTI/feasibility-metamodel-python), which translates the preconditions into Cypher queries and evaluates them on the instance graph. The instances and the preconditions in `case_studies/` of that repository are the source of the tables in the supplementary material.

## Current counts

- Main metamodel: 43 entities (16 generic a priori, 16 instance specific, 11 a posteriori), 65 relationships, 8 generalizations; 20 entities in the core metamodel
- Motivating example: 39 entities, 50 relationships, 3 threat steps
- CS1: 43 entities, 55 relationships, 5 threat steps
- CS2: 52 entities, 72 relationships, 5 threat steps
- CS3: 42 entities, 53 relationships, 5 threat steps
- CS4: 47 entities, 65 relationships, 4 threat steps
- CS5: 55 entities, 69 relationships, 7 threat steps

## Interaction

Graphs are draggable. **Save layout** stores positions in local browser storage; **Reset layout** restores the generated layout.
On the main page, hollow-triangle arrows are UML generalizations, dashed lines attach the association classes
(PrivilegeLevel to grantsAccessTo, and the attributes of counters) to their associations, and **Core metamodel only** filters the core.
On case-study pages, threat-step borders show the feasibility outcome (feasible, not feasible, undetermined, adversary-side)
in either the original instance or the negative variant (variants A and B for the motivating example); clicking a threat step shows its precondition and satisfying entities.
