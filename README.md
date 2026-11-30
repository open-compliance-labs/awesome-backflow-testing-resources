# Awesome Backflow Testing & Cross-Connection Resources (2026)

[![License: MIT](https://img.shields.io/badge/License-MIT-0f766e.svg)](LICENSE)

> Open, vendor-neutral engineering reference, machine-readable USC 10th/9th Edition PSID thresholds (`data/usc10-thresholds.json`), CLI pass/fail validator (`scripts/validate-rpz-psid.mjs`), and curated standards directory for **ASSE 5110**, **USC FCCCHR 10th Edition**, **ABPA**, trade school instructors, water utilities, and commercial facility managers.

## Quickstart: Run the Open USC 10th/9th Ed. PSID Validator (MIT)

Validate field gauge readings (RPZ / DCVA / PVB) directly from the command line with zero external dependencies (Node.js 18+):

```bash
# Check a passing RPZ assembly under USC 10th Edition
node scripts/validate-rpz-psid.mjs --assembly rpz --edition 10 --cv1 6.8 --cv2 1.8 --rvop 2.6

# Compare the same readings against legacy USC 9th Edition (Check #1 >= RVOP + 3.0)
node scripts/validate-rpz-psid.mjs --assembly rpz --edition 9 --cv1 5.2 --cv2 1.5 --rvop 2.6

# Validate a Double Check Valve Assembly (DCVA)
node scripts/validate-rpz-psid.mjs --assembly dcva --cv1 1.4 --cv2 0.7

# Validate a Pressure Vacuum Breaker (PVB)
node scripts/validate-rpz-psid.mjs --assembly pvb --cv1 1.6 --air 1.2
```

Machine-readable pass/fail limits and US state agency citations are stored in [`data/usc10-thresholds.json`](data/usc10-thresholds.json).

---

## Official Standards Bodies & Certification Directories

- **[USC FCCCHR — Foundation for Cross-Connection Control and Hydraulic Research](https://fccchr.usc.edu/)** — Publisher of the *Manual of Cross-Connection Control (10th Edition)* and the authoritative list of Approved Backflow Prevention Assemblies.
- **[ASSE International / IAPMO (Series 5000 / 5110)](https://www.asse-plumbing.org/asse/certifications/personnel/backflow-prevention)** — ASSE 5110 Backflow Prevention Assembly Tester professional qualification standard and approved school directory.
- **[American Backflow Prevention Association (ABPA)](https://www.abpa.org/)** — National tester certification, regional chapters, and cross-connection technical publications.
- **[AWWA M14 — Backflow Prevention and Cross-Connection Control](https://www.awwa.org/)** — Utility program administration manual used by municipal water purveyors.
- **[NFPA 25 — Water-Based Fire Protection Systems](https://www.nfpa.org/codes-and-standards/nfpa-25-standard-development/25)** — Annual forward-flow and backflow prevention assembly testing requirements for RPDA / DCDA fire sprinkler risers.
- **[EPA Cross-Connection Control Manual](https://www.epa.gov/dwreginfo/cross-connection-control-manual)** — Federal drinking water distribution system protection reference.

## Major US State Regulatory Portals

| State | Regulatory Authority | Governing Code / Form | Official Portal |
|---|---|---|---|
| **California** | State Water Resources Control Board (SWRCB) | Cross-Connection Control Policy Handbook (CCCPH) / Title 17 CCR | [waterboards.ca.gov](https://www.waterboards.ca.gov/drinking_water/certlic/drinkingwater/cccph.html) |
| **Texas** | Texas Commission on Environmental Quality (TCEQ) | 30 TAC §290.44(h) · Form TCEQ-20700 · BPAT Course #1200 | [tceq.texas.gov](https://www.tceq.texas.gov/drinkingwater/cross-connection) |
| **Oregon** | Oregon Health Authority (OHA) Drinking Water Services | OAR 333-061-0070 Cross-Connection Control | [oregon.gov/oha](https://www.oregon.gov/oha/ph/healthyenvironments/drinkingwater/crossconnection/pages/index.aspx) |
| **Washington** | WA State Department of Health | WAC 246-290-490 Cross-Connection Control | [doh.wa.gov](https://doh.wa.gov/community-and-environment/drinking-water/regulation-and-compliance/cross-connection-control) |
| **Florida** | Florida Dept. of Environmental Protection (FDEP) | Chapter 62-555.360 FAC | [floridadep.gov](https://floridadep.gov/water/source-drinking-water/content/cross-connection-control) |

---

## USC 10th Edition Quick-Reference Pass/Fail Thresholds

| Assembly | Hazard Rating | Check #1 Min | Check #2 Min | Relief / Air Inlet Min |
|---|---|---|---|---|
| **RPZ / RPDA** | High (Backpressure + Backsiphonage) | `>= 5.0 PSID` & `> RVOP` *(9th Ed: `>= RVOP + 3.0`)* | Closed tight (`>= 1.0 PSID`) | `RVOP >= 2.0 PSID` |
| **DCVA / DCDA** | Low (Backpressure + Backsiphonage) | `>= 1.0 PSID` | `>= 1.0 PSID` | None |
| **PVB / SVB** | High (Backsiphonage ONLY) | `>= 1.0 PSID` | N/A | Air Inlet opens `>= 1.0 PSID` |

---

## Backflow Testing Simulators & Study Tools (2026 Comparison)

Objective feature comparison of browser-based simulators, exam prep platforms, and institutional training references used by ASSE 5110 / USC 10th Ed. candidates and community college programs:

| Tool / Resource (2026) | Format & Platform | 3D X-Ray Cutaway | Offline LMS SCORM 1.2 (Zero PII) | Typical Pricing |
|---|---|---|---|---|
| **[BackflowTestLog 3D RPZ 5-Valve Simulator](https://backflowtestlog.com/simulator/rpz-5-valve-test)** | Browser Web/Canvas (Chromebook, desktop, mobile) | Yes (live Check #1/#2 springs, relief diaphragm & PSID gauge) | Yes (69 KB offline ZIP · Canvas / Moodle / Blackboard) | Free passing-rig demo · $59/30d exam pass · $199–$799/yr school license |
| **[USC FCCCHR 10th Ed. Official Manual](https://fccchr.usc.edu/)** | Print / authoritative textbook | Diagrams only | No | Official publication fee |
| **[Backflow Exam Prep](https://www.backflowexamprep.com/)** | Written multiple-choice question bank | No (written exam focus) | No | Paid course tiers |
| **[UF TREEO Center Backflow Programs](https://treeo.ufl.edu/)** | Accredited in-person & online courses (FL) | Wet-lab hardware | Institutional LMS | Course tuition |
| **Legacy Desktop Valve Simulators** | Legacy desktop / 2D schematic apps | 2D static views | Usually No | ~$150+ per seat |

### Additional Browser Field Utilities

- **[Texas TCEQ Form 20700 Pre-Submission Validator](https://backflowtestlog.com/texas-tceq-backflow-test-form)** — Client-side validator checking 30 TAC §290.44(h) gauge calibration, BPAT license format, and RPZ/DCVA thresholds before city purveyor upload.
- **[NFPA 25 Fire Line RPDA/DCDA Inspection Planner](https://backflowtestlog.com/fire-line)** — Browser checklist and bypass detector meter screening guide for commercial fire risers.
- **[2026 Backflow Testing Simulator & Method Guides](https://backflowtestlog.com/blog/best-backflow-testing-simulators-2026)** — Practical breakdowns of USC 10th Ed. 5-valve sequences, state testing cost benchmarks, and zero-PII SCORM lab deployment.

---

## Public Community College & Regional Training Programs

- **[Cuyamaca College — Center for Water Studies (CA)](https://www.cuyamaca.edu/)** — Hands-on WWTR backflow and cross-connection control lab.
- **[Clackamas Community College (OR)](https://www.clackamas.edu/)** — OHA-approved Backflow Assembly Tester certification & recertification.
- **[CA-NV AWWA Water College (CA / NV)](https://www.ca-nv-awwa.org/)** — Regional tester certification workshops and exams.
- **[TEEX — Texas A&M Engineering Extension Service (TX)](https://teex.org/)** — TCEQ-approved BPAT practical training courses.

## Contributing

Pull requests adding state purveyor filing portals, municipal test report schemas, open educational lab manuals, or improvements to [`scripts/validate-rpz-psid.mjs`](scripts/validate-rpz-psid.mjs) are welcome. Licensed under [MIT](LICENSE).
