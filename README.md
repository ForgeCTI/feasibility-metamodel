# Feasibility-Oriented Metamodel Website

Static HTML/CSS/JS site for the interactive feasibility-oriented metamodel and case-study implementations.

## Local preview

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`.

## Pages

- `/` interactive metamodel generated from `metamodel_v2-Leonardo's touch.drawio.xml`
- `/cases/` case-study suite
- `/cases/cs1/` CS1 implementation
- `/cases/cs2/` CS2 implementation
- `/cases/cs3/` CS3 implementation
- `/cases/cs4/` CS4 implementation
- `/cases/cs5/` CS5 implementation from `metamodel_v2-case5.drawio.xml`

## Interaction

The main metamodel graph and the case-study implementation graphs are draggable. Use **Save layout** to store adjusted positions in local browser storage and **Reset layout** to return to the generated Draw.io layout.


## Latest main metamodel update

The main metamodel was regenerated from the latest uploaded Draw.io model and contains 39 entities and 61 relationships. The main graph remains draggable with Save layout and Reset layout support.

## Current implementation counts

- Main metamodel: 39 entities, 61 relationships
- CS1: 42 entities, 51 relationships
- CS2: 35 entities, 46 relationships
- CS3: 30 entities, 36 relationships
- CS4: 51 entities, 65 relationships
- CS5: placeholder

## CS3 review fix

CS3 was regenerated from the latest uploaded `metamodel_v2-case3.drawio (1).xml`. Edge-label cells are excluded from the entity count, so only actual Draw.io entity boxes are rendered as nodes.


## Latest CS4 generation

CS4 was regenerated from `metamodel_v2-case4.drawio.xml` and contains 51 entities and 65 relationships.
