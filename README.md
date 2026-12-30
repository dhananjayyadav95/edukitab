# EduCopy (`edupaper`)

An affordable, offline-first educational device for students in Nepal designed to replace recurring purchases of textbooks and paper exercise books.

## Product Philosophy

1. No mandatory monthly subscription to use the device.
2. Students own their books and handwritten notes locally.
3. Repairable, durable, and usable for several academic years.

## Target

- **Retail price ceiling:** NPR 10,000 or less (to be validated against real OEM quotes, freight, taxes, warranty, and distribution—not yet confirmed).
- **Non-negotiable requirement:** Handwriting must be saved locally (not merely displayed temporarily like an ordinary LCD writing board).
- **Core use cases:** Subject folders, PDF textbook reading, direct handwriting/annotation on pages, separate practice notebooks, offline operation, occasional USB-C charging, microSD expansion.

## Illustrative Target Budget (Planning Ceiling)

| Line Item | Target (NPR) |
| --- | ---: |
| Display and writing layer | 3,500 |
| Processor, RAM, and motherboard | 2,500 |
| Storage | 400 |
| Battery and charging | 800 |
| Enclosure and buttons | 700 |
| Assembly and testing | 500 |
| Warranty and development reserve | 1,000 |
| Packaging and logistics | 600 |
| **Total** | **10,000** |

*Note: This is an illustrative planning allocation from the initial brainstorming thread, not a supplier quotation.*

## Parallel Investigation Plan

- **Prototype A (software-first):** Adapt an existing low-cost Android tablet + stylus to test the EduCopy app, PDF annotation, local saving, and real handwriting comfort.
- **Prototype B (hardware-first / OEM):** Source quotations for a simplified 7–8" OEM Android tablet with confirmed stylus/digitizer support at 100 / 500 / 1,000 / 5,000 units, keeping e-paper as a benchmark comparison.

## Project Structure

```text
edupaper/
├── docs/
│   └── source-chatgpt-conversation.md   # Archived initial brainstorming transcript
├── prototype-a/                         # Software-first Android tablet prototype & tests
├── prototype-b/                         # OEM technical specs, RFQ, & supplier quotes
└── research/                            # Market pricing, landed-cost model, & comparison rubric
```
