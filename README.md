# GrantEngine-Sci (Pre-Award Edition)
An advanced STEM research administration co-pilot designed to automate budgeting, compliance packaging, and adversarial red-team review cycles for academic faculty.

## Features Built

### 1. Module A: Budgeting, Financial Escalation & Cost Justification Engine
- **MTDC Calculator:** Automatically applies Modified Total Direct Cost (MTDC) rules. Excludes equipment ($\ge \$5,000$), tuition remission, subaward costs exceeding the first $\$25,000$, and patient care from F&A calculations.
- **Personnel Escalation Matrix:** Projects multi-year salaries adjusted for cost-of-living adjustments (defaults to $3.5\%$/annum) including fringe benefits.
- **Consumable & Core Facility Modeler:** Translates lab utilization rates (microscopy hours, sequencing runs, high-performance computing allocations) into line-item direct costs.
- **Justification Generator:** Instantly builds academic-style Budget Justification text detailing why each allocation is necessary to achieve specific scientific objectives.

### 2. Module B: Compliance & Formatting Package Builder
- **SciENcv Biosketch:** Frames personal statements and contributions to science (citations, PubMed IDs, and DOIs) around the current proposal goals.
- **NIH 2023 DMS Plan:** Pre-populates multi-page Data Management and Sharing plans covering standards, repositories, preservation timelines, and oversight structures.
- **Facilities Statement:** Integrates hardware assets, workspace capacities, and computing cluster metrics into a feasibility narrative.
- **Commitment Letters:** Compiles templates for Department Chairs, External Collaborators, and Core Facilities.

### 3. Module C: Technical Narrative & Visuals
- **Specific Aims Structurer:** Models aims around the standard 4-paragraph framework: Hook/Gap, Solution/Premise, Distinct Aims, and Payoff/Impact.
- **Plan B Risk Assessor:** Anchors an Aim-by-Aim "Potential Pitfalls and Alternative Strategies" section to mitigate hostile reviewer triage.
- **Visual Diagram Blueprinter:** Renders dynamic SVG illustrations (5-Year Gantt Charts and experimental workflows) alongside corresponding LaTeX TikZ codes.

### 4. Adversarial Red-Team Logic Auditor
- Audits aims and text for **non-independence** (Aim 2 failing if Aim 1 yields negative results).
- Scans for **statistical power justifications** and cohort sample sizes ($N$).
- Verifies proper baseline **biological controls** (wildtype litters, shams).
- Calculates a simulated **Hostile Reviewer Impact Score (1.0 to 9.0)** based on standard NIH criteria (where lower is superior).

### 5. Export Preparation
- Compiles proposal data into **Pandoc-Ready Markdown (`.md`)**, **Clean LaTeX templates (`.tex`)**, or **Styled Academic Print Layouts (HTML)** with selectable margins and font scaling.

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) installed on your machine.

### Installation & Run
1. Navigate to the project root directory.
2. Launch the local web server using:
   ```bash
   npm start
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

### Quick Usage Flow
1. **Intake Presets:** Choose from existing presets in the header dropdown (e.g. *NIH R01: Cortical Circuits in ASD Model* or *NSF CISE: Distributed ML for Edge Devices*) to instantly populate the application.
2. **Review Budget:** Go to the **Financial Engine** tab to see the multi-year spreadsheet calculations. Add customized direct consumables to observe F&A adjustments.
3. **Draft Aims & Red-Team Audit:** Go to **Technical Narrative** to adjust paragraphs, then switch to the **Red-Team Audit** tab to review identified risk parameters and copy recommended remediation prose.
4. **Export:** Compile the finished supplementary documents inside the **Export Center** in Markdown or LaTeX configurations.
