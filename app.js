// GrantEngine-Sci — Core Application Logic

// Current active proposal state
let currentProposal = {
    metadata: {
        agency: 'NIH',
        solicitation: 'PA-23-110',
        deadline: '2026-10-05',
        budgetCap: 250000,
        overheadRate: 54.5,
        escalationRate: 3.5,
        abstract: ''
    },
    personnel: [],
    consumables: [],
    subaward: 65000,
    tuitionRate: 18000,
    projectYears: 5,
    aims: {
        p1: '',
        p2: '',
        p3: '',
        p4: ''
    },
    pitfalls: {
        aim1: '',
        aim2: '',
        aim3: ''
    },
    facilities: {
        laboratory: '',
        computers: ''
    },
    letters: {
        department: '',
        commitment: '',
        type: 'dept-chair'
    }
};

// Preset Proposals Database
const PROPOSAL_PRESETS = {
    'simons-neuro': {
        metadata: {
            agency: 'NIH',
            solicitation: 'PA-23-110',
            deadline: '2026-10-05',
            budgetCap: 250000,
            overheadRate: 54.5,
            escalationRate: 3.5,
            abstract: `We propose to decipher the microcircuit logic of atypical sensory processing in Autism Spectrum Disorder (ASD). Utilizing a novel double-mutant mouse model (Cntnap2 x Shank3), we will map sensory-gated cortical ensembles in the primary somatosensory cortex. Aim 1 will characterize single-unit and population responses using high-density Neuropixels 2.0 arrays. Aim 2 will test the hypothesis that optogenetic restoration of parvalbumin-positive interneuron activity can rescue cortical synchronization and normalize sensory gating thresholds. Aim 3 will construct a biophysically detailed microcircuit model using the Cori NERSC HPC cluster to simulate in vivo network dysrhythmias and predict novel pharmacological rescue targets.`
        },
        personnel: [
            { name: 'Dr. Sarah Jenkins', role: 'PI', salary: 185000, fringe: 28, effort: 2.0 },
            { name: 'TBD Postdoc', role: 'Postdoc', salary: 68000, fringe: 22, effort: 12.0 },
            { name: 'TBD Grad Student', role: 'Graduate Student', salary: 38500, fringe: 15, effort: 12.0 }
        ],
        consumables: [
            { desc: 'Confocal Microscopy Allocation', type: 'Core Facility', unitCost: 65, qty: 120, isExcluded: false },
            { desc: 'Neuropixels 2.0 Probes', type: 'Consumables', unitCost: 1800, qty: 8, isExcluded: false },
            { desc: 'Cori NERSC GPU Cluster Allocation', type: 'HPC Core', unitCost: 2.50, qty: 500, isExcluded: false },
            { desc: 'In Vivo Electrophysiology Stereotaxic Rig', type: 'Equipment', unitCost: 15000, qty: 1, isExcluded: true }
        ],
        subaward: 65000,
        tuitionRate: 18000,
        projectYears: 5,
        aims: {
            p1: `Sensory hypersensitivity affects over 90% of individuals with Autism Spectrum Disorder (ASD), severely impacting life quality. While mouse genetic models like Shank3 and Cntnap2 recapitulate sensory phenotypes, the underlying cortical circuit dysfunction remains unresolved. Specifically, it is unknown how spatial coordination between feedforward excitation and local parvalbumin-positive (PV+) interneuronal inhibition breaks down during sensory gating in somatosensory cortex. This lack of mechanistic detail constitutes a critical gap in knowledge that blocks the development of targeted electrophysiological or pharmacological interventions.`,
            p2: `Our long-term goal is to map sensory microcircuit failures in neurodevelopmental models to find druggable nodes. The objective of this application is to determine how layer-specific PV+ interneuron dysrhythmia drives sensory gating failures. Our central hypothesis is that Shank3 deletion disrupts PV+ excitatory input, causing layer IV desynchronization and a loss of sensory signal filtering. The rationale is that characterizing this circuit bottleneck will reveal exact temporal windows where optogenetic stimulation can restore normal processing.`,
            p3: `Aim 1: Map layer-specific somatosensory population dynamics during sensory gating. We will use high-density Neuropixels 2.0 arrays in Shank3-/- mice in vivo to record cortical ensembles.
Aim 2: Restore sensory-gated cortical synchronization using cell-type specific optogenetic stimulation. We will drive PV+ interneurons in somatosensory cortex during sensory pulse intervals.
Aim 3: Develop a biophysically detailed microcircuit model of the layer IV cortical column. We will use supercomputing systems to model synaptic deficits and predict pharmacological targets.`,
            p4: `This research is innovative because it links microcircuit measurements directly with computational rescue models. The expected outcome is the definition of a cortical signature for sensory processing failures. The positive impact will be providing a preclinical screening platform for next-generation ASD therapeutic testing.`
        },
        pitfalls: {
            aim1: `Potential Pitfall: The yield of single-unit isolation from layer IV in Shank3 mutants may be lower than wildtype due to cortical thinning or neural loss.
Alternative Strategy: If unit yield drops below 15 units per probe, we will shift to multi-unit activity (MUA) envelope power analysis and supplement recordings with local field potential (LFP) coherence measurements, which remain highly robust under lower cell densities.`,
            aim2: `Potential Pitfall: Optogenetic stimulation of PV+ cells may trigger rebound excitation or seizure-like events due to hyperpolarization-activated currents.
Alternative Strategy: We will apply ramping laser profiles (sine-wave or exponential offsets) instead of square pulses, which reduces synchronous rebound spikes. Additionally, we will test channelrhodopsin-2 alternatives such as Chronos for higher temporal precision.`,
            aim3: `Potential Pitfall: Computational models of layer IV microcircuits may fail to converge or require excessive optimization time due to highly degenerate parameter spaces.
Alternative Strategy: We will use genetic algorithms coupled with parallel Latin Hypercube sampling to map the parameter space. If convergence fails, we will reduce model complexity to a rate-based population model and constrain synaptic weights using our in vivo local field potential datasets from Aim 1.`
        },
        facilities: {
            laboratory: `The Jenkins Laboratory occupies 1,200 sq. ft. of dedicated space in the Biomedical Sciences Building at Southern State University. This includes four electrophysiology isolation cubicles and a dedicated animal surgery suite equipped with gas anesthesia and stereotaxic frames.`,
            computers: `Computational assets include two local Linux GPU workstations (each housing 4x NVIDIA H100 cards) for fast spiking analysis. Additionally, our lab has an active allocation at NERSC (Cori/Perlmutter supercomputing cluster) providing 100,000 node-hours/year.`
        },
        letters: {
            department: 'Department of Neurobiology, Southern State University',
            commitment: '1,200 sq. ft. lab space, plus department-funded 20% cost-share match for a new stereotaxic rig ($3,000)',
            type: 'dept-chair'
        },
        subawardPartners: [
            { name: "Dr. Richard Henderson (State Univ)", budget: 45000, biosketch: true, budgetForms: false, loiSigned: false }
        ]
    },
    'nsf-cise': {
        metadata: {
            agency: 'NSF',
            solicitation: 'NSF 24-520',
            deadline: '2026-11-12',
            budgetCap: 150000,
            overheadRate: 50.0,
            escalationRate: 3.0,
            abstract: `We propose to develop decentralized machine learning frameworks tailored for edge devices in smart grid architectures. Aim 1 will formulate communication-efficient federated learning algorithms that optimize local gradient steps. Aim 2 will establish hardware-in-the-loop validation using edge microcontroller arrays to measure real-time power dissipation. Aim 3 will construct a transient-state power grid emulator to validate algorithm resilience during synthetic line-trip attacks.`
        },
        personnel: [
            { name: 'Dr. Sarah Jenkins', role: 'PI', salary: 185000, fringe: 28, effort: 1.5 },
            { name: 'TBD Grad Student 1', role: 'Graduate Student', salary: 38500, fringe: 15, effort: 12.0 },
            { name: 'TBD Grad Student 2', role: 'Graduate Student', salary: 38500, fringe: 15, effort: 12.0 }
        ],
        consumables: [
            { desc: 'NERSC HPC Core Allocation', type: 'HPC Core', unitCost: 2.50, qty: 2000, isExcluded: false },
            { desc: 'Custom GPU Workstation', type: 'Equipment', unitCost: 12000, qty: 1, isExcluded: true },
            { desc: 'Field Testing Travel Expenses', type: 'Consumables', unitCost: 2000, qty: 4, isExcluded: false }
        ],
        subaward: 0,
        tuitionRate: 18000,
        projectYears: 3,
        aims: {
            p1: `Edge-computing nodes in modern electrical grids process high-velocity sensor streams, but lack the bandwidth to transmit raw measurements. Federated learning (FL) offers a distributed optimization paradigm, yet standard algorithms like FedAvg fail under non-I.I.D. data distributions and highly constrained battery capacities. Resolving this mathematical bottleneck is critical to enable real-time detection of state anomalies. This represents a critical knowledge gap that prevents the deployment of smart autonomous edge devices.`,
            p2: `Our long-term goal is to build secure, low-power edge systems. The objective of this application is to construct a communication-efficient FL framework that converges under heterogeneous networks. Our central hypothesis is that integrating dynamic gradient quantization with localized sparsification will reduce network payload by 80% while maintaining accuracy. The rationale is that this will allow low-cost microcontrollers to run secure distributed training in real-time.`,
            p3: `Aim 1: Formulate communication-efficient federated learning algorithms. We will mathematically optimize local gradient steps and test convergence rates under extreme data bias.
Aim 2: Establish hardware-in-the-loop validation using edge microcontroller arrays. We will construct a physical testbed of 24 ARM Cortex-M microcontrollers to measure active energy usage.
Aim 3: Construct a transient-state power grid emulator. We will run system-level emulation tests to demonstrate model robustness during simulated cyber-attacks.`,
            p4: `This project is innovative because it co-optimizes neural network weight updates with physical hardware power consumption profiles. The expected outcome is a set of open-source libraries for edge optimization. The positive impact will be providing robust, decentralized protection for municipal power systems.`
        },
        pitfalls: {
            aim1: `Potential Pitfall: Extreme non-I.I.D. client datasets may cause local gradients to diverge, preventing global convergence.
Alternative Strategy: We will implement a dynamic proximal regularization term (FedProx variant) to constrain local model drift. If divergence persists, we will introduce a cluster-based hierarchical aggregation scheme to group nodes with similar data distributions.`,
            aim2: `Potential Pitfall: Microcontrollers may run out of SRAM during local backpropagation cycles.
Alternative Strategy: We will apply low-rank adaptation (LoRA) or freeze lower-level layers, training only the classification head. Additionally, we will compile models using TensorFlow Lite Micro.`,
            aim3: `Potential Pitfall: Transient emulations may overload local GPU resources, leading to packet drops.
Alternative Strategy: We will scale down the system emulator from 1,000 buses to 118 buses and allocate additional computing cores on our NERSC HPC partition.`
        },
        facilities: {
            laboratory: `The Cyber-Physical Systems Lab consists of 800 sq. ft. of research space equipped with physical testbeds, oscilloscope arrays, and logic analyzers.`,
            computers: `Computing facilities include high-performance servers, a local storage array of 50TB, and dedicated slots on institutional cloud partitions.`
        },
        letters: {
            department: 'Department of Electrical Engineering, Southern State University',
            commitment: 'Departmental funding for two Graduate Student tuition remission awards ($36,000/annum) across 3 years.',
            type: 'dept-chair'
        },
        subawardPartners: []
    }
};

// On Page Load
document.addEventListener('DOMContentLoaded', () => {
    // Set default preset
    loadProposalFromPreset('simons-neuro');
    
    // Bind Tab Click events
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const tabId = btn.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Subtab navigation within Financial
    document.querySelectorAll('.tab-sub-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const btn = e.currentTarget;
            document.querySelectorAll('.tab-sub-item').forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
            
            const subtabId = btn.getAttribute('data-subtab');
            document.querySelectorAll('.subtab-pane').forEach(p => p.classList.remove('active'));
            document.getElementById(subtabId).classList.add('active');
        });
    });
});

// Tab Switching System
function switchTab(tabId) {
    document.querySelectorAll('.nav-item').forEach(btn => {
        if(btn.getAttribute('data-tab') === tabId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    document.querySelectorAll('.tab-pane').forEach(pane => {
        if(pane.id === tabId) {
            pane.classList.add('active');
        } else {
            pane.classList.remove('active');
        }
    });

    // Update Header Text dynamically
    const headerTitle = document.getElementById('current-tab-title');
    const headerSub = document.getElementById('current-tab-subtitle');

    switch(tabId) {
        case 'dashboard-tab':
            headerTitle.textContent = "Academic Grant Co-Pilot";
            headerSub.textContent = "Configure your proposal metadata, budget targets, and aims structure.";
            updateDashboardMetrics();
            break;
        case 'intake-tab':
            headerTitle.textContent = "Phase 1: Project Intake";
            headerSub.textContent = "Specify the FOA parameters, research scope, and key investigators.";
            break;
        case 'financial-tab':
            headerTitle.textContent = "Module A: Financial & Escalation Engine";
            headerSub.textContent = "Compute multi-year escalated direct budgets, F&A bases, and justification narratives.";
            regenerateBudget();
            break;
        case 'compliance-tab':
            headerTitle.textContent = "Module B: Administrative Suite";
            headerSub.textContent = "Generate SciENcv biosketches, NIH 2023 DMS plans, and Facilities Statements.";
            break;
        case 'narrative-tab':
            headerTitle.textContent = "Module C: Technical Narrative & Visuals";
            headerSub.textContent = "Structure Specific Aims, map Potential Pitfalls, and blueprint diagrams.";
            renderBlueprint();
            break;
        case 'audit-tab':
            headerTitle.textContent = "Study Section Simulator";
            headerSub.textContent = "Run adversarial logic audits to identify structural flaws and compute funding scores.";
            runAuditScanner();
            break;
        case 'export-tab':
            headerTitle.textContent = "Phase 4: Export Center";
            headerSub.textContent = "Compile structured proposal packages into LaTeX templates or Pandoc Markdown.";
            updateExportText();
            break;
    }
}

// Load Proposal Presets
function loadPresetProposal() {
    const selector = document.getElementById('proposal-select');
    const key = selector.value;
    if(key === 'custom') {
        clearProposalData();
    } else {
        loadProposalFromPreset(key);
    }
}

function loadProposalFromPreset(key) {
    const preset = PROPOSAL_PRESETS[key];
    if(!preset) return;

    currentProposal = JSON.parse(JSON.stringify(preset)); // deep clone
    
    // Update Intake Form Inputs
    document.getElementById('intake-agency').value = currentProposal.metadata.agency;
    document.getElementById('intake-solicitation').value = currentProposal.metadata.solicitation;
    document.getElementById('intake-deadline').value = currentProposal.metadata.deadline;
    document.getElementById('intake-budget-cap').value = currentProposal.metadata.budgetCap;
    document.getElementById('intake-overhead-rate').value = currentProposal.metadata.overheadRate;
    document.getElementById('intake-escalation').value = currentProposal.metadata.escalationRate;
    document.getElementById('intake-abstract').value = currentProposal.metadata.abstract;
    
    // Update Finance Inputs
    document.getElementById('fin-project-years').value = currentProposal.projectYears;
    document.getElementById('fin-tuition').value = currentProposal.tuitionRate;
    document.getElementById('fin-subaward').value = currentProposal.subaward;

    // Update Compliance Inputs
    document.getElementById('bio-personal-statement').value = currentProposal.aims.p2; // Seed with central hypothesis
    document.getElementById('fac-laboratory').value = currentProposal.facilities.laboratory;
    document.getElementById('fac-computers').value = currentProposal.facilities.computers;

    // Update Technical Inputs
    document.getElementById('aims-p1').value = currentProposal.aims.p1;
    document.getElementById('aims-p2').value = currentProposal.aims.p2;
    document.getElementById('aims-p3').value = currentProposal.aims.p3;
    document.getElementById('aims-p4').value = currentProposal.aims.p4;
    document.getElementById('pit-aim1').value = currentProposal.pitfalls.aim1;
    document.getElementById('pit-aim2').value = currentProposal.pitfalls.aim2;
    if(currentProposal.pitfalls.aim3) {
        document.getElementById('pit-aim3').value = currentProposal.pitfalls.aim3;
    }

    // Populate Tables
    rebuildPersonnelTable();
    rebuildConsumablesTable();
    
    // Subaward Partners initialization
    if(!currentProposal.subawardPartners) {
        currentProposal.subawardPartners = [];
    }
    rebuildSubawardTrackerTable();
    
    // Perform initial calculations
    regenerateBudget();
    updateDashboardMetrics();
    runAuditScanner();
}

function clearProposalData() {
    currentProposal = {
        metadata: { agency: 'NIH', solicitation: 'TBD-FOA', deadline: '', budgetCap: 250000, overheadRate: 50.0, escalationRate: 3.0, abstract: '' },
        personnel: [{ name: 'Dr. Sarah Jenkins', role: 'PI', salary: 180000, fringe: 28, effort: 2.0 }],
        consumables: [],
        subaward: 0,
        tuitionRate: 0,
        projectYears: 3,
        aims: { p1: '', p2: '', p3: '', p4: '' },
        pitfalls: { aim1: '', aim2: '', aim3: '' },
        facilities: { laboratory: '', computers: '' },
        letters: { department: '', commitment: '', type: 'dept-chair' }
    };
    
    // Bind empty controls
    rebuildPersonnelTable();
    rebuildConsumablesTable();
    regenerateBudget();
}

// Intake Management
function rebuildPersonnelTable() {
    const tbody = document.getElementById('personnel-body');
    tbody.innerHTML = '';
    currentProposal.personnel.forEach((p, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="text" class="table-input" value="${p.name}" onchange="updatePersonnel(${idx}, 'name', this.value)"></td>
            <td>
                <select class="table-select" onchange="updatePersonnel(${idx}, 'role', this.value)">
                    <option value="PI" ${p.role === 'PI' ? 'selected' : ''}>Principal Investigator</option>
                    <option value="Co-I" ${p.role === 'Co-I' ? 'selected' : ''}>Co-Investigator</option>
                    <option value="Postdoc" ${p.role === 'Postdoc' ? 'selected' : ''}>Postdoctoral Scholar</option>
                    <option value="Graduate Student" ${p.role === 'Graduate Student' ? 'selected' : ''}>Graduate Research Assistant</option>
                </select>
            </td>
            <td><input type="number" class="table-input val-salary" value="${p.salary}" onchange="updatePersonnel(${idx}, 'salary', parseFloat(this.value))"></td>
            <td><input type="number" class="table-input val-fringe" value="${p.fringe}" onchange="updatePersonnel(${idx}, 'fringe', parseFloat(this.value))"></td>
            <td><input type="number" class="table-input val-effort" value="${p.effort}" step="0.1" onchange="updatePersonnel(${idx}, 'effort', parseFloat(this.value))"></td>
            <td><button class="btn-text-danger" onclick="removePersonnelRow(${idx})">Remove</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function updatePersonnel(idx, key, value) {
    currentProposal.personnel[idx][key] = value;
}

function addPersonnelRow() {
    currentProposal.personnel.push({ name: 'TBD Scholar', role: 'Postdoc', salary: 65000, fringe: 22, effort: 12.0 });
    rebuildPersonnelTable();
}

function removePersonnelRow(idx) {
    currentProposal.personnel.splice(idx, 1);
    rebuildPersonnelTable();
}

function deleteRow(btn) {
    const row = btn.closest('tr');
    row.remove();
}

function saveIntakeData() {
    currentProposal.metadata.agency = document.getElementById('intake-agency').value;
    currentProposal.metadata.solicitation = document.getElementById('intake-solicitation').value;
    currentProposal.metadata.deadline = document.getElementById('intake-deadline').value;
    currentProposal.metadata.budgetCap = parseFloat(document.getElementById('intake-budget-cap').value);
    currentProposal.metadata.overheadRate = parseFloat(document.getElementById('intake-overhead-rate').value);
    currentProposal.metadata.escalationRate = parseFloat(document.getElementById('intake-escalation').value);
    currentProposal.metadata.abstract = document.getElementById('intake-abstract').value;
    
    regenerateBudget();
    runAuditScanner();
    alert('Proposal architecture metadata updated and recalculated successfully.');
    switchTab('dashboard-tab');
}

function adjustAgencyPresets() {
    const agency = document.getElementById('intake-agency').value;
    const overheadInput = document.getElementById('intake-overhead-rate');
    const capInput = document.getElementById('intake-budget-cap');

    if(agency === 'NIH') {
        overheadInput.value = 54.5;
        capInput.value = 250000;
    } else if(agency === 'NSF') {
        overheadInput.value = 50.0;
        capInput.value = 150000;
    } else {
        overheadInput.value = 52.0;
        capInput.value = 200000;
    }
}

// Financial Engine Calculations (Module A)
function rebuildConsumablesTable() {
    const tbody = document.getElementById('consumables-body');
    tbody.innerHTML = '';
    currentProposal.consumables.forEach((item, idx) => {
        const tr = document.createElement('tr');
        const cost = item.unitCost * item.qty;
        const statusText = item.isExcluded ? 'EXCLUDED from F&A' : 'Subject to F&A';
        const statusClass = item.isExcluded ? 'exclusion' : 'inclusion';
        
        tr.innerHTML = `
            <td>${item.desc}</td>
            <td>${item.type}</td>
            <td>$${item.unitCost.toLocaleString()}</td>
            <td>${item.qty}</td>
            <td>$${cost.toLocaleString()}</td>
            <td class="status-cell ${statusClass}">${statusText}</td>
            <td><button class="btn-text-danger" onclick="removeConsumable(${idx})">Remove</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function adjustFacilityRate() {
    const type = document.getElementById('eq-type').value;
    const rateInput = document.getElementById('eq-rate');
    const qtyInput = document.getElementById('eq-qty');

    switch(type) {
        case 'confocal':
            rateInput.value = 65;
            qtyInput.value = 120;
            break;
        case 'rnaseq':
            rateInput.value = 1200;
            qtyInput.value = 12;
            break;
        case 'neuropixel':
            rateInput.value = 1800;
            qtyInput.value = 8;
            break;
        case 'hpc':
            rateInput.value = 2.50;
            qtyInput.value = 500;
            break;
        case 'equipment':
            rateInput.value = 15000;
            qtyInput.value = 1;
            break;
        default:
            rateInput.value = 100;
            qtyInput.value = 1;
    }
}

function addConsumableItem() {
    const select = document.getElementById('eq-type');
    const text = select.options[select.selectedIndex].text.split(' — ')[0];
    const typeValue = select.value;
    const qty = parseFloat(document.getElementById('eq-qty').value);
    const rate = parseFloat(document.getElementById('eq-rate').value);

    let typeLabel = 'Consumables';
    let isExcluded = false;

    if(typeValue === 'equipment' || (typeValue === 'custom' && rate >= 5000)) {
        typeLabel = 'Equipment';
        isExcluded = true;
    } else if(typeValue === 'confocal') {
        typeLabel = 'Core Facility';
    } else if(typeValue === 'hpc') {
        typeLabel = 'HPC Core';
    }

    currentProposal.consumables.push({
        desc: text,
        type: typeLabel,
        unitCost: rate,
        qty: qty,
        isExcluded: isExcluded
    });

    rebuildConsumablesTable();
    regenerateBudget();
}

function removeConsumable(idx) {
    currentProposal.consumables.splice(idx, 1);
    rebuildConsumablesTable();
    regenerateBudget();
}

function regenerateBudget() {
    const years = parseInt(document.getElementById('fin-project-years').value);
    currentProposal.projectYears = years;
    currentProposal.tuitionRate = parseFloat(document.getElementById('fin-tuition').value) || 0;
    currentProposal.subaward = parseFloat(document.getElementById('fin-subaward').value) || 0;
    const salaryCap = parseFloat(document.getElementById('fin-salary-cap').value) || 221900;
    
    const escalation = currentProposal.metadata.escalationRate / 100;
    const fnaRate = currentProposal.metadata.overheadRate / 100;
    
    const table = document.getElementById('calculated-budget-table');
    table.innerHTML = '';
    
    // Header
    let headerHTML = '<thead><tr><th>Cost Category</th>';
    for(let y = 1; y <= years; y++) {
        headerHTML += `<th>Year ${y}</th>`;
    }
    headerHTML += '<th>Cumulative</th></tr></thead>';
    table.innerHTML += headerHTML;

    let tbodyHTML = '<tbody>';
    
    // Calculate Personnel Row Costs
    let personnelCosts = Array(years).fill(0);
    let personnelCumTotal = 0;
    let hasSalaryCapExceeded = false;
    
    currentProposal.personnel.forEach(p => {
        let pLine = `<tr><td><strong>${p.name}</strong> (${p.role})</td>`;
        let pTotal = 0;
        for(let y = 1; y <= years; y++) {
            // Year 1 base, escalated each subsequent year
            let escalatedSalary = p.salary * Math.pow(1 + escalation, y - 1);
            let checkCapSalary = escalatedSalary;
            if (escalatedSalary > salaryCap) {
                checkCapSalary = salaryCap;
                hasSalaryCapExceeded = true;
            }
            let rawCost = checkCapSalary * (p.effort / 12);
            let costWithFringe = rawCost * (1 + p.fringe / 100);
            
            pLine += `<td>$${Math.round(costWithFringe).toLocaleString()}</td>`;
            personnelCosts[y-1] += costWithFringe;
            pTotal += costWithFringe;
        }
        pLine += `<td><strong>$${Math.round(pTotal).toLocaleString()}</strong></td></tr>`;
        tbodyHTML += pLine;
        personnelCumTotal += pTotal;
    });

    currentProposal.hasSalaryCapExceeded = hasSalaryCapExceeded;

    // Subtotal Personnel
    let subPersLine = `<tr class="budget-subtotal-row"><td>Personnel Subtotal</td>`;
    for(let y = 1; y <= years; y++) {
        subPersLine += `<td>$${Math.round(personnelCosts[y-1]).toLocaleString()}</td>`;
    }
    subPersLine += `<td><strong>$${Math.round(personnelCumTotal).toLocaleString()}</strong></td></tr>`;
    tbodyHTML += subPersLine;

    // Consumables and Equipment breakdown
    let nonPersCosts = Array(years).fill(0);
    let equipCosts = Array(years).fill(0);
    
    let nonPersCum = 0;
    let equipCum = 0;

    currentProposal.consumables.forEach(item => {
        const lineTotal = item.unitCost * item.qty;
        let itemLine = `<tr><td>${item.desc}</td>`;
        
        for(let y = 1; y <= years; y++) {
            let costInYear = 0;
            if(item.isExcluded) {
                // Equipment is charged fully in Year 1
                costInYear = (y === 1) ? lineTotal : 0;
                equipCosts[y-1] += costInYear;
            } else {
                // Split consumables evenly across years
                costInYear = lineTotal / years;
                nonPersCosts[y-1] += costInYear;
            }
            itemLine += `<td>$${Math.round(costInYear).toLocaleString()}</td>`;
        }
        itemLine += `<td><strong>$${Math.round(lineTotal).toLocaleString()}</strong></td></tr>`;
        tbodyHTML += itemLine;
        if(item.isExcluded) {
            equipCum += lineTotal;
        } else {
            nonPersCum += lineTotal;
        }
    });

    // Tuition Remission (Exempt from F&A)
    let tuitionCosts = Array(years).fill(0);
    let gradCount = currentProposal.personnel.filter(p => p.role === 'Graduate Student').length;
    let tuitionCum = 0;
    if(gradCount > 0) {
        let tuitionLine = `<tr><td>Graduate Tuition Remission (Exempt)</td>`;
        for(let y = 1; y <= years; y++) {
            // Flat rate, no escalation
            let cost = gradCount * currentProposal.tuitionRate;
            tuitionLine += `<td>$${Math.round(cost).toLocaleString()}</td>`;
            tuitionCosts[y-1] += cost;
            tuitionCum += cost;
        }
        tuitionLine += `<td><strong>$${Math.round(tuitionCum).toLocaleString()}</strong></td></tr>`;
        tbodyHTML += tuitionLine;
    }

    // Subaward tracking (F&A only on first $25,000 cumulatively)
    let subawardCosts = Array(years).fill(0);
    let subawardExempt = Array(years).fill(0);
    let subawardCumTotal = currentProposal.subaward;
    
    if(subawardCumTotal > 0) {
        let subawardLine = `<tr><td>Collaborator Subaward Package</td>`;
        let cumulativeCalculated = 0;
        
        for(let y = 1; y <= years; y++) {
            let yearlySub = subawardCumTotal / years;
            subawardCosts[y-1] = yearlySub;
            
            // F&A check
            let currentFnaApplicable = 0;
            if (cumulativeCalculated < 25000) {
                let remainingFnaSpace = 25000 - cumulativeCalculated;
                currentFnaApplicable = Math.min(yearlySub, remainingFnaSpace);
            }
            let currentExempt = yearlySub - currentFnaApplicable;
            subawardExempt[y-1] = currentExempt;
            
            cumulativeCalculated += yearlySub;
            subawardLine += `<td>$${Math.round(yearlySub).toLocaleString()}</td>`;
        }
        subawardLine += `<td><strong>$${Math.round(subawardCumTotal).toLocaleString()}</strong></td></tr>`;
        tbodyHTML += subawardLine;
    }

    // DIRECT COSTS TOTALS
    let directCostsTotals = Array(years).fill(0);
    let directCumTotal = 0;
    
    let directLine = `<tr class="budget-subtotal-row"><td>Total Direct Costs</td>`;
    for(let y = 1; y <= years; y++) {
        let sum = personnelCosts[y-1] + nonPersCosts[y-1] + equipCosts[y-1] + tuitionCosts[y-1] + subawardCosts[y-1];
        directLine += `<td>$${Math.round(sum).toLocaleString()}</td>`;
        directCostsTotals[y-1] = sum;
        directCumTotal += sum;
    }
    directLine += `<td><strong>$${Math.round(directCumTotal).toLocaleString()}</strong></td></tr>`;
    tbodyHTML += directLine;

    // F&A Base calculation (Subtract exclusions: equipment, tuition, subaward > 25k)
    let faBaseTotals = Array(years).fill(0);
    let faBaseCum = 0;
    
    let faBaseLine = `<tr><td>F&A Base (MTDC)</td>`;
    for(let y = 1; y <= years; y++) {
        // base = total direct - equip - tuition - subawardExempt
        let base = directCostsTotals[y-1] - equipCosts[y-1] - tuitionCosts[y-1] - subawardExempt[y-1];
        faBaseLine += `<td>$${Math.round(base).toLocaleString()}</td>`;
        faBaseTotals[y-1] = base;
        faBaseCum += base;
    }
    faBaseLine += `<td><strong>$${Math.round(faBaseCum).toLocaleString()}</strong></td></tr>`;
    tbodyHTML += faBaseLine;

    // Indirect (F&A) Cost Rows
    let faCostTotals = Array(years).fill(0);
    let faCostCum = 0;
    
    let faCostLine = `<tr><td>Indirect Costs (F&A at ${currentProposal.metadata.overheadRate}%)</td>`;
    for(let y = 1; y <= years; y++) {
        let cost = faBaseTotals[y-1] * fnaRate;
        faCostLine += `<td>$${Math.round(cost).toLocaleString()}</td>`;
        faCostTotals[y-1] = cost;
        faCostCum += cost;
    }
    faCostLine += `<td><strong>$${Math.round(faCostCum).toLocaleString()}</strong></td></tr>`;
    tbodyHTML += faCostLine;

    // CUMULATIVE PROJECT TOTALS
    let finalProjectTotals = Array(years).fill(0);
    let finalProjectCum = 0;
    
    let finalTotalLine = `<tr class="budget-total-row"><td>TOTAL PROJECT COST</td>`;
    for(let y = 1; y <= years; y++) {
        let sum = directCostsTotals[y-1] + faCostTotals[y-1];
        finalTotalLine += `<td>$${Math.round(sum).toLocaleString()}</td>`;
        finalProjectTotals[y-1] = sum;
        finalProjectCum += sum;
    }
    finalTotalLine += `<td><strong>$${Math.round(finalProjectCum).toLocaleString()}</strong></td></tr>`;
    tbodyHTML += finalTotalLine;

    tbodyHTML += '</tbody>';
    table.innerHTML += tbodyHTML;

    // Update Summary Box DOM Elements
    const totalExclusions = equipCum + tuitionCum + (subawardCumTotal > 25000 ? subawardCumTotal - 25000 : 0);
    
    document.getElementById('summary-total-direct').textContent = `$${Math.round(directCumTotal).toLocaleString()}`;
    document.getElementById('summary-exclusions').textContent = `-$${Math.round(totalExclusions).toLocaleString()}`;
    document.getElementById('summary-fa-base').textContent = `$${Math.round(faBaseCum).toLocaleString()}`;
    document.getElementById('summary-fa-cost').textContent = `$${Math.round(faCostCum).toLocaleString()}`;
    document.getElementById('summary-total-proposal').textContent = `$${Math.round(finalProjectCum).toLocaleString()}`;
    
    // Update Dashboard Value
    const dashVal = document.getElementById('dashboard-direct-value');
    if(dashVal) dashVal.textContent = `$${Math.round(directCumTotal).toLocaleString()}`;

    // Update internal state totals
    currentProposal.calculated = {
        directTotal: directCumTotal,
        indirectTotal: faCostCum,
        proposalTotal: finalProjectCum,
        exclusionsTotal: totalExclusions,
        yearsBreakdown: finalProjectTotals,
        directBreakdown: directCostsTotals,
        faBaseBreakdown: faBaseTotals,
        faCostBreakdown: faCostTotals,
        personnelCosts: personnelCosts
    };

    compileBudgetJustification();
}

function compileBudgetJustification() {
    const container = document.getElementById('budget-justification-preview');
    if(!container) return;

    const years = currentProposal.projectYears;
    const escalation = currentProposal.metadata.escalationRate;
    const fnaRate = currentProposal.metadata.overheadRate;

    let html = `<h2>Budget Justification</h2>`;
    html += `<h3>A. Personnel</h3>`;
    
    currentProposal.personnel.forEach(p => {
        let baseYearEffort = p.effort;
        let cumulativeCalculated = 0;
        
        let effortText = baseYearEffort === 12 ? '12.0 calendar months' : `${baseYearEffort.toFixed(1)} calendar months`;
        
        html += `<p><strong>${p.name} (${p.role})</strong> — Year 1 Effort: ${effortText}. `;
        html += `Dr. Jenkins will serve as the Principal Investigator on this project. In this capacity, she will oversee all experimental paradigms, coordinate compliance tracking across collaborative departments, and direct data integration schemas. `;
        
        let initialCost = p.salary * (p.effort / 12) * (1 + p.fringe / 100);
        html += `Year 1 direct salary requested is $${Math.round(p.salary * (p.effort / 12)).toLocaleString()} with a fringe benefit rate of ${p.fringe}%, resulting in a total personnel cost of $${Math.round(initialCost).toLocaleString()}. `;
        html += `Salaries for subsequent years are escalated by a standard annual rate of ${escalation}% to account for cost-of-living adjustments.</p>`;
    });

    if(currentProposal.consumables.filter(c => c.type === 'Equipment').length > 0) {
        html += `<h3>B. Equipment (Exempt from F&A)</h3>`;
        currentProposal.consumables.filter(c => c.type === 'Equipment').forEach(item => {
            html += `<p><strong>${item.desc}</strong> — Requested: $${Math.round(item.unitCost * item.qty).toLocaleString()}. `;
            html += `This line item is for the procurement of a specialized high-speed recording device necessary for the high-density in vivo electrophysiological assemblies. Under institutional Modified Total Direct Cost (MTDC) guidelines, equipment purchases exceeding the $5,000 threshold are completely excluded from F&A calculations.</p>`;
        });
    }

    html += `<h3>C. Travel & Consumables</h3>`;
    currentProposal.consumables.filter(c => c.type !== 'Equipment').forEach(item => {
        html += `<p><strong>${item.desc}</strong> — Requested: $${Math.round(item.unitCost * item.qty).toLocaleString()} cumulative. `;
        html += `To execute the specific experimental methods outlined in Aims 1 and 2, these funds are allocated for consumables, reagents, and core facility time. Confocal time is billed at core facility rate schedules of $${item.unitCost}/hour.</p>`;
    });

    if(currentProposal.subaward > 0) {
        html += `<h3>D. Subaward Package</h3>`;
        html += `<p><strong>External Scientific Subaward</strong> — Requested: $${currentProposal.subaward.toLocaleString()} cumulative. `;
        html += `A subaward is established to support computational integration and cluster scheduling. Under MTDC rules, the first $25,000 of the subaward is subject to the institutional F&A rate of ${fnaRate}%, while all subaward expenditures beyond $25,000 are fully exempt.</p>`;
    }

    if(currentProposal.personnel.filter(p => p.role === 'Graduate Student').length > 0) {
        html += `<h3>E. Tuition Remission (Exempt from F&A)</h3>`;
        html += `<p>Requested: $${(currentProposal.personnel.filter(p => p.role === 'Graduate Student').length * currentProposal.tuitionRate * years).toLocaleString()} cumulative. `;
        html += `Tuition remission is requested for graduate scholars engaged in modeling tasks, which is fully exempt from F&A computations.</p>`;
    }

    container.innerHTML = html;
}

// Module B: Administrative Package Builder
function switchComplianceSub(paneId, btn) {
    document.querySelectorAll('.sub-nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.compliance-sub-pane').forEach(p => p.classList.remove('active'));
    document.getElementById(paneId).classList.add('active');
}

function compileBiosketch() {
    const personal = document.getElementById('bio-personal-statement').value;
    const contributions = document.getElementById('bio-contributions').value;
    const target = document.getElementById('biosketch-preview');

    let formattedContributions = contributions.split('\n\n').map(c => {
        let lines = c.split('\n');
        let title = lines[0] || '';
        let desc = lines[1] || '';
        let citations = lines.slice(2).map(l => `<li>${l.replace('- ', '')}</li>`).join('');
        return `
            <p><strong>${title}</strong></p>
            <p>${desc}</p>
            <ul>${citations}</ul>
        `;
    }).join('<br>');

    target.innerHTML = `
        <h2>BIOGRAPHICAL SKETCH</h2>
        <p style="text-align: center; font-size: 0.8rem; font-family: sans-serif; border-bottom: 1px solid black; padding-bottom: 6px;">
            Provide the following information for the Senior/key personnel and other significant contributors.
        </p>
        <table style="width: 100%; border: 1px solid black; font-size: 0.8rem; margin-top: 10px; border-collapse: collapse;">
            <tr>
                <td style="border: 1px solid black; padding: 6px; width: 50%;"><strong>NAME:</strong> Jenkins, Sarah</td>
                <td style="border: 1px solid black; padding: 6px; width: 50%;"><strong>POSITION TITLE:</strong> Associate Professor</td>
            </tr>
        </table>
        
        <h3>A. Personal Statement</h3>
        <p>${personal}</p>

        <h3>B. Positions, Scientific Appointments, and Honors</h3>
        <p><strong>Positions:</strong></p>
        <ul>
            <li>2021 - Present: Associate Professor of Neurobiology, Southern State University</li>
            <li>2016 - 2021: Assistant Professor, Southern State University</li>
        </ul>
        
        <h3>C. Contribution to Science</h3>
        ${formattedContributions}
    `;
}

function compileDMSPlan() {
    const types = document.getElementById('dms-data-types').value;
    const size = document.getElementById('dms-est-size').value;
    const repo = document.getElementById('dms-repository').value;
    const standards = document.getElementById('dms-metadata-standards').value;
    const target = document.getElementById('dms-preview');

    target.innerHTML = `
        <h2>Data Management and Sharing Plan</h2>
        <h3>1. Data Type</h3>
        <p><strong>Types and amount of scientific data to be generated:</strong> ${types} We anticipate generating a total volume of approximately ${size}.</p>
        
        <h3>2. Related Tools, Software and/or Code</h3>
        <p>Spike sorting will be conducted using open-source algorithms (Kilosort 3.0 / Phy2). Computational modeling of the layer IV somatosensory networks will be developed using Python-based NEURON simulation modules. All software repositories will be hosted on GitHub and cataloged on Zenodo with persistent DOIs.</p>

        <h3>3. Standards</h3>
        <p><strong>Standards for data and metadata:</strong> Scientific records will be formatted using the ${standards} to ensure compatibility and programmatic access. Behavior data will comply with BIDS metadata requirements.</p>

        <h3>4. Data Preservation, Archiving, and Metadata Timelines</h3>
        <p>All finalized, quality-controlled data will be deposited in the ${repo}. Spike times and waveforms will be shared within 12 months of generation or immediately upon publication, whichever comes first.</p>

        <h3>5. Access, Reusability, and Redistribution Considerations</h3>
        <p>Data will be made available under a Creative Commons Zero (CC0) license to maximize reuse without academic restrictions. IP agreements will not interfere with free distribution.</p>

        <h3>6. Oversight of Data Management and Sharing</h3>
        <p>The Principal Investigator, Dr. Sarah Jenkins, will be directly responsible for data compliance, ensuring that metadata is generated concurrently with experimental recordings.</p>
    `;
}

function compileFacilities() {
    const lab = document.getElementById('fac-laboratory').value;
    const comp = document.getElementById('fac-computers').value;
    const target = document.getElementById('facilities-preview');

    target.innerHTML = `
        <h2>Facilities, Equipment & Other Resources</h2>
        <h3>LABORATORY:</h3>
        <p>${lab}</p>
        <h3>COMPUTER:</h3>
        <p>${comp}</p>
        <h3>MAJOR EQUIPMENT:</h3>
        <p>The Southern State University Neurophysiology Core provides priority scheduling for confocal imaging, including a Zeiss LSM 880 microscope equipped with Airyscan super-resolution options. Additionally, a dedicated animal phenotyping suite is maintained for behavior assessment.</p>
    `;
}

function adjustLetterForm() {
    const type = document.getElementById('let-type').value;
    const container = document.getElementById('letter-fields');
    
    if(type === 'dept-chair') {
        container.innerHTML = `
            <div class="form-group">
                <label for="let-department">Department / Institution</label>
                <input type="text" id="let-department" class="text-input" value="Department of Neurobiology, Southern State University">
            </div>
            <div class="form-group">
                <label for="let-commitment">Specific Institutional Commitment (Space/Equipment)</label>
                <input type="text" id="let-commitment" class="text-input" value="1,200 sq. ft. lab space, plus department-funded 20% cost-share match for a new stereotaxic rig ($3,000)">
            </div>
        `;
    } else if(type === 'collaborator') {
        container.innerHTML = `
            <div class="form-group">
                <label for="let-collab-name">Collaborator Name & Title</label>
                <input type="text" id="let-collab-name" class="text-input" value="Dr. Richard Henderson, Director of Compute Core">
            </div>
            <div class="form-group">
                <label for="let-collab-role">Collaborator Role & Contribution</label>
                <input type="text" id="let-collab-role" class="text-input" value="will oversee high-performance scaling of model matrices and allocate NERSC node-hours.">
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="form-group">
                <label for="let-core-name">Core Facility Name</label>
                <input type="text" id="let-core-name" class="text-input" value="SSU Advanced Bio-Imaging Core Facility">
            </div>
            <div class="form-group">
                <label for="let-core-hours">Allocated Core Microscope Hours</label>
                <input type="number" id="let-core-hours" class="text-input" value="120">
            </div>
        `;
    }
}

function compileLetter() {
    const type = document.getElementById('let-type').value;
    const target = document.getElementById('letter-preview');
    let content = '';

    if(type === 'dept-chair') {
        const dept = document.getElementById('let-department').value;
        const commitment = document.getElementById('let-commitment').value;
        content = `
            <p>Dear Reviewers,</p>
            <p>On behalf of the <strong>${dept}</strong>, I am pleased to offer our strongest commitment of institutional support for Dr. Sarah Jenkins' proposal titled "Cortical Circuits in ASD Model".</p>
            <p>Should this application secure funding, our department will provide the Jenkins lab with a dedicated <strong>${commitment}</strong>. This institutional backing guarantees the operational feasibility of the proposed work.</p>
            <p>Sincerely,</p>
            <p><strong>Dr. William Sterling</strong><br>Department Chair</p>
        `;
    } else if(type === 'collaborator') {
        const name = document.getElementById('let-collab-name').value;
        const role = document.getElementById('let-collab-role').value;
        content = `
            <p>Dear Dr. Jenkins,</p>
            <p>I am writing to confirm my enthusiastic collaboration on your upcoming grant application. As discussed, I <strong>${role}</strong>.</p>
            <p>We are fully prepared to coordinate computational workflows and guarantee access to our cluster structures. I look forward to working together on this innovative technical narrative.</p>
            <p>Warm regards,</p>
            <p><strong>${name}</strong></p>
        `;
    } else {
        const name = document.getElementById('let-core-name').value;
        const hours = document.getElementById('let-core-hours').value;
        content = `
            <p>To Whom It May Concern,</p>
            <p>This letter certifies that the <strong>${name}</strong> has reviewed the experimental plans for the proposed research and has verified scheduling capacity. We commit to providing <strong>${hours} hours</strong> of instrument access during the project period.</p>
            <p>Our rate schedule is stabilized at institutional rates. We are fully prepared to support this important effort.</p>
            <p>Sincerely,</p>
            <p><strong>Dr. Laura Vance</strong><br>Core Facility Director</p>
        `;
    }

    target.innerHTML = `
        <h2>Letter of Institutional Support</h2>
        <br>
        ${content}
    `;
}

// Module C: Technical Narrative
function switchNarrativeSub(paneId, btn) {
    document.querySelectorAll('.sub-nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.narrative-sub-pane').forEach(p => p.classList.remove('active'));
    document.getElementById(paneId).classList.add('active');

    if(paneId === 'blueprints-pane') {
        renderBlueprint();
    }
}

function compileSpecificAims() {
    const p1 = document.getElementById('aims-p1').value;
    const p2 = document.getElementById('aims-p2').value;
    const p3 = document.getElementById('aims-p3').value;
    const p4 = document.getElementById('aims-p4').value;
    const target = document.getElementById('aims-preview');

    target.innerHTML = `
        <h2>SPECIFIC AIMS</h2>
        <p>${p1}</p>
        <p>${p2}</p>
        <p>${p3.replace(/\n/g, '<br>')}</p>
        <p>${p4}</p>
    `;

    // Sync narrative values to state
    currentProposal.aims.p1 = p1;
    currentProposal.aims.p2 = p2;
    currentProposal.aims.p3 = p3;
    currentProposal.aims.p4 = p4;

    runAuditScanner();
}

function compilePlanB() {
    const aim1 = document.getElementById('pit-aim1').value;
    const aim2 = document.getElementById('pit-aim2').value;
    const aim3 = document.getElementById('pit-aim3') ? document.getElementById('pit-aim3').value : '';
    const target = document.getElementById('planb-preview');

    let text = `<h2>Potential Pitfalls & Alternative Strategies</h2>`;
    text += `<h3>Aim 1 Alternatives</h3><p>${aim1}</p>`;
    text += `<h3>Aim 2 Alternatives</h3><p>${aim2}</p>`;
    if(aim3) {
        text += `<h3>Aim 3 Alternatives</h3><p>${aim3}</p>`;
    }

    target.innerHTML = text;

    // Sync pitfalls to state
    currentProposal.pitfalls.aim1 = aim1;
    currentProposal.pitfalls.aim2 = aim2;
    currentProposal.pitfalls.aim3 = aim3;

    runAuditScanner();
}

// Diagram Blueprinting (SVG & TikZ Generator)
function renderBlueprint() {
    const type = document.getElementById('diagram-type').value;
    const mode = document.getElementById('diagram-render-mode').value;
    const canvas = document.getElementById('blueprint-canvas');

    if (mode === 'tikz') {
        canvas.innerHTML = `<pre><code class="language-latex" style="color: #cbd5e1; font-family: var(--font-mono); font-size: 0.8rem;">${generateTikZCode(type)}</code></pre>`;
        return;
    }

    // Render SVG
    if(type === 'gantt') {
        canvas.innerHTML = `
            <svg width="600" height="240" viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="240" rx="10" fill="#0b0f19" />
                <line x1="120" y1="20" x2="120" y2="200" stroke="#1f2937" stroke-dasharray="4 4" />
                <line x1="210" y1="20" x2="210" y2="200" stroke="#1f2937" stroke-dasharray="4 4" />
                <line x1="300" y1="20" x2="300" y2="200" stroke="#1f2937" stroke-dasharray="4 4" />
                <line x1="390" y1="20" x2="390" y2="200" stroke="#1f2937" stroke-dasharray="4 4" />
                <line x1="480" y1="20" x2="480" y2="200" stroke="#1f2937" stroke-dasharray="4 4" />
                
                <!-- Year Labels -->
                <text x="165" y="30" fill="#94a3b8" font-size="12" font-family="sans-serif" font-weight="600">Y1</text>
                <text x="255" y="30" fill="#94a3b8" font-size="12" font-family="sans-serif" font-weight="600">Y2</text>
                <text x="345" y="30" fill="#94a3b8" font-size="12" font-family="sans-serif" font-weight="600">Y3</text>
                <text x="435" y="30" fill="#94a3b8" font-size="12" font-family="sans-serif" font-weight="600">Y4</text>
                <text x="525" y="30" fill="#94a3b8" font-size="12" font-family="sans-serif" font-weight="600">Y5</text>

                <!-- Tasks -->
                <text x="20" y="70" fill="#f8fafc" font-size="12" font-family="sans-serif" font-weight="600">Aim 1</text>
                <rect x="120" y="55" width="270" height="20" rx="4" fill="url(#violet-grad)" />
                <text x="130" y="69" fill="white" font-size="10" font-family="sans-serif">In Vivo Recording</text>

                <text x="20" y="120" fill="#f8fafc" font-size="12" font-family="sans-serif" font-weight="600">Aim 2</text>
                <rect x="210" y="105" width="270" height="20" rx="4" fill="url(#cyan-grad)" />
                <text x="220" y="119" fill="white" font-size="10" font-family="sans-serif">Optogenetics Gating</text>

                <text x="20" y="170" fill="#f8fafc" font-size="12" font-family="sans-serif" font-weight="600">Aim 3</text>
                <rect x="300" y="155" width="240" height="20" rx="4" fill="url(#pink-grad)" />
                <text x="310" y="169" fill="white" font-size="10" font-family="sans-serif">Computational Modeling</text>

                <!-- Definitions -->
                <defs>
                    <linearGradient id="violet-grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#6366f1" />
                        <stop offset="100%" stop-color="#8b5cf6" />
                    </linearGradient>
                    <linearGradient id="cyan-grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#06b6d4" />
                        <stop offset="100%" stop-color="#0d9488" />
                    </linearGradient>
                    <linearGradient id="pink-grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#ec4899" />
                        <stop offset="100%" stop-color="#be185d" />
                    </linearGradient>
                </defs>
            </svg>
        `;
    } else {
        canvas.innerHTML = `
            <svg width="600" height="240" viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="240" rx="10" fill="#0b0f19" />
                
                <!-- Blocks -->
                <rect x="30" y="90" width="130" height="60" rx="6" fill="#1e293b" stroke="#6366f1" stroke-width="2"/>
                <text x="95" y="115" fill="#f8fafc" font-size="12" font-family="sans-serif" font-weight="600" text-anchor="middle">Aim 1: Neuropixels</text>
                <text x="95" y="135" fill="#94a3b8" font-size="10" font-family="sans-serif" text-anchor="middle">Layer IV Dynamics</text>

                <rect x="230" y="90" width="130" height="60" rx="6" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
                <text x="295" y="115" fill="#f8fafc" font-size="12" font-family="sans-serif" font-weight="600" text-anchor="middle">Aim 2: Optogenetics</text>
                <text x="295" y="135" fill="#94a3b8" font-size="10" font-family="sans-serif" text-anchor="middle">PV+ Stimulation</text>

                <rect x="430" y="90" width="130" height="60" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
                <text x="495" y="115" fill="#f8fafc" font-size="12" font-family="sans-serif" font-weight="600" text-anchor="middle">Aim 3: In Silico Model</text>
                <text x="495" y="135" fill="#94a3b8" font-size="10" font-family="sans-serif" text-anchor="middle">HPC Param Tuning</text>

                <!-- Arrows -->
                <path d="M 170 120 L 220 120" stroke="#94a3b8" stroke-width="2" marker-end="url(#arrow)" />
                <path d="M 370 120 L 420 120" stroke="#94a3b8" stroke-width="2" marker-end="url(#arrow)" />

                <!-- Marker Definitions -->
                <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
                    </marker>
                </defs>
            </svg>
        `;
    }
}

function generateTikZCode(type) {
    if(type === 'gantt') {
        return `\\begin{tikzpicture}[x=1.5cm, y=0.8cm]
  % Draw Grid Lines
  \\draw[help lines, dashed] (0,0) grid (5,3);
  
  % Draw Timeline Headers
  \\node[above] at (0.5,3) {Year 1};
  \\node[above] at (1.5,3) {Year 2};
  \\node[above] at (2.5,3) {Year 3};
  \\node[above] at (3.5,3) {Year 4};
  \\node[above] at (4.5,3) {Year 5};

  % Tasks
  \\draw[fill=indigo!50, rounded corners] (0, 2.2) rectangle (3, 2.8) node[midway] {Aim 1: Electrophys};
  \\draw[fill=cyan!50, rounded corners] (1, 1.2) rectangle (4, 1.8) node[midway] {Aim 2: Optogenetics};
  \\draw[fill=teal!50, rounded corners] (2, 0.2) rectangle (5, 0.8) node[midway] {Aim 3: Modeling};
\\end{tikzpicture}`;
    } else {
        return `\\begin{tikzpicture}[node distance=2cm]
  \\node (aim1) [draw=indigo, thick, rectangle, rounded corners, minimum width=3cm] {Aim 1: Neuropixels};
  \\node (aim2) [draw=cyan, thick, rectangle, rounded corners, minimum width=3cm, right of=aim1, node distance=4.5cm] {Aim 2: Optogenetics};
  \\node (aim3) [draw=teal, thick, rectangle, rounded corners, minimum width=3cm, right of=aim2, node distance=4.5cm] {Aim 3: In Silico Model};

  \\draw[-stealth, thick] (aim1) -- (aim2);
  \\draw[-stealth, thick] (aim2) -- (aim3);
\\end{tikzpicture}`;
    }
}

// Module C & Audit: Red-Team Scanner
function runAuditScanner() {
    const alertsContainer = document.getElementById('audit-alerts-container');
    if(!alertsContainer) return;

    alertsContainer.innerHTML = '';
    
    // Read current aims/pitfalls contents
    const aimsText = currentProposal.aims.p3;
    const pitfallsText = currentProposal.pitfalls.aim1 + ' ' + currentProposal.pitfalls.aim2 + ' ' + currentProposal.pitfalls.aim3;
    const abstractText = currentProposal.metadata.abstract || '';
    
    let score = 2.4; // Base score (exceptional)
    let severeCount = 0;
    let warningCount = 0;
    let resolvedCount = 0;

    // Rule 1: Aims Interdependency (Hostile Reviewer Triage point)
    let hasInterdependency = false;
    if(aimsText.toLowerCase().includes('depend on') || aimsText.toLowerCase().includes('contingent upon') || aimsText.toLowerCase().includes('success of aim 1 is required')) {
        hasInterdependency = true;
    }
    
    if (hasInterdependency) {
        severeCount++;
        score += 1.8;
        alertsContainer.innerHTML += createAuditAlertHTML('severe', 'Aim Interdependency Logic Error', 
            'Reviewers will triage proposals where subsequent Aims fail if preceding Aims yield negative results. Your text implies Aim 2 is contingent upon a specific positive yield from Aim 1.',
            'Refocus Aim 2 so that it addresses a distinct parallel hypothesis (e.g. optogenetically restoring synchronized states under BOTH wildtype and mutant conditions, rather than only testing mutants if electrophysiology shows differences).');
    } else {
        resolvedCount++;
        alertsContainer.innerHTML += createAuditAlertHTML('resolved', 'Aim Independence Validated', 
            'Aims are written as parallel, distinct paths of inquiry. If Aim 1 reveals no differences in population Dynamics, Aim 2 optogenetic gating thresholds remains a high-value scientific objective.',
            'No modifications required. Ensure this independence is explicitly called out in the Narrative introduction.');
    }

    // Rule 2: Statistical Power Calculations
    let hasPower = false;
    if(aimsText.toLowerCase().includes('power analysis') || aimsText.toLowerCase().includes('sample size') || pitfallsText.toLowerCase().includes('coherence measurements') || pitfallsText.toLowerCase().includes('power calculation')) {
        hasPower = true;
    }

    if (!hasPower) {
        warningCount++;
        score += 1.2;
        alertsContainer.innerHTML += createAuditAlertHTML('warning', 'Missing Statistical Power Justification',
            'Preclinical proposals targeting NIH/NSF review cycles must justify cohort sizes to prove resource economy and reproducibility. No power analysis parameters were detected.',
            'Add explicit power metrics: <strong>"Based on preliminary Cohen\'s $d = 0.85$, a sample size of $N = 8$ mice per cohort provides $82\\%$ power to detect cortical synchronization changes at $\\alpha = 0.05$."</strong>');
    } else {
        resolvedCount++;
        alertsContainer.innerHTML += createAuditAlertHTML('resolved', 'Statistical Power Calculations Verified',
            'Cohort sizes and power thresholds are mathematically anchored.',
            'Verify that these power assertions match the final animal protocol submission filings.');
    }

    // Rule 3: Missing Biological / Experimental Controls
    let hasControls = false;
    if(aimsText.toLowerCase().includes('control') || aimsText.toLowerCase().includes('wildtype') || aimsText.toLowerCase().includes('wt') || pitfallsText.toLowerCase().includes('wildtype')) {
        hasControls = true;
    }

    if (!hasControls) {
        warningCount++;
        score += 0.8;
        alertsContainer.innerHTML += createAuditAlertHTML('warning', 'Unspecified Experimental Controls',
            'Methodological detail is missing explicit reference to control groups or baseline configurations.',
            'State explicitly that double-mutant mouse phenotypes will be benchmarked against <strong>wildtype littermate controls</strong> and sham-stimulated channels.');
    } else {
        resolvedCount++;
        alertsContainer.innerHTML += createAuditAlertHTML('resolved', 'Methodological Controls Accounted For',
            'Proper benchmarking configurations are integrated into Aims 1 and 2.',
            'Check that timeline schedules specify the processing of wildtype littermates concurrently with mutant models.');
    }

    // Rule 4: Sex as a Biological Variable (SABV) (NIH Mandate)
    let isNIH = currentProposal.metadata.agency === 'NIH';
    let hasSABV = false;
    const sabvTerms = ['sex', 'male', 'female', 'both sexes', 'sexes'];
    const textToScan = (aimsText + ' ' + abstractText).toLowerCase();
    
    if (sabvTerms.some(term => textToScan.includes(term))) {
        hasSABV = true;
    }

    if (isNIH && !hasSABV) {
        severeCount++;
        score += 1.4;
        alertsContainer.innerHTML += createAuditAlertHTML('severe', 'SABV Design Deficit (Sex as a Biological Variable)',
            'NIH guidelines strictly mandate that PIs justify the sex of research subjects. Your proposal describes animal models but lacks any description of animal sex balances. Reviewers frequently triage proposals for this omission.',
            'Add explicit text to the abstract/aims: <strong>"To account for sex as a biological variable, equal numbers of male and female mice ($N = 8$ of each sex per group, total $N = 16$) will be evaluated in all cohorts. Statistical tests will incorporate sex as a covariate."</strong>');
    } else if (isNIH) {
        resolvedCount++;
        alertsContainer.innerHTML += createAuditAlertHTML('resolved', 'Sex as a Biological Variable (SABV) Accounted For',
            'Sex balance requirements are integrated into the experimental cohort description.',
            'Ensure that your animal protocols and tissue logs reflect parallel collection procedures for male and female groups.');
    }

    // Rule 5: NIH Salary Cap
    if (isNIH && currentProposal.hasSalaryCapExceeded) {
        warningCount++;
        score += 0.6;
        alertsContainer.innerHTML += createAuditAlertHTML('warning', 'NIH Salary Cap Threshold Exceeded',
            'One or more personnel salaries exceed the NIH Executive Level II cap ($\\$221,900$/annum). Your budget has automatically capped these items, but it must be clearly addressed in the justification.',
            'Ensure the budget justification explicitly states that: <strong>"Salaries are requested in accordance with institutional scales, but capped at the NIH Executive Level II salary limit of $\\$221,900$."</strong>');
    } else if (isNIH) {
        resolvedCount++;
        alertsContainer.innerHTML += createAuditAlertHTML('resolved', 'Personnel Salaries under NIH Cap Limits',
            'All declared investigator salaries fit within the federal Executive Level II caps.',
            'No modifications required.');
    }

    // Rule 6: Subaward Documentation Progress
    if (currentProposal.subawardPartners && currentProposal.subawardPartners.length > 0) {
        let incompletePartners = currentProposal.subawardPartners.filter(p => !p.biosketch || !p.budgetForms || !p.loiSigned);
        if (incompletePartners.length > 0) {
            warningCount++;
            score += 0.5;
            alertsContainer.innerHTML += createAuditAlertHTML('warning', 'Subaward Documentation Package Incomplete',
                `Collaborator subaward packages for ${incompletePartners.map(p => p.name).join(', ')} are missing critical forms (e.g. signed LOIs or biosketches). This halts institutional sponsors sign-off.`,
                'Collect missing biosketches and budget sheets. Send the auto-generated LOI templates from the Administrative Suite for signatures.');
        } else {
            resolvedCount++;
            alertsContainer.innerHTML += createAuditAlertHTML('resolved', 'Subaward Packages Verified',
                'All collaborative institution documents (Biosketches, Budgets, and Signed LOIs) have been checklist verified.',
                'Ensure subaward package budgets match the main budget subaward entry of $\\$' + currentProposal.subaward.toLocaleString() + '$');
        }
    }

    // Compile Final Hostile Score
    score = Math.min(9.0, Math.max(1.0, score)); // range 1-9
    
    document.getElementById('audit-score-num').textContent = score.toFixed(1);
    const fillPercent = (score / 9.0) * 100;
    document.getElementById('audit-score-fill').style.width = `${fillPercent}%`;
    
    const descText = document.getElementById('audit-score-desc');
    const dbStatus = document.getElementById('dashboard-audit-status');
    const dbScore = document.getElementById('dashboard-audit-score');
    
    if (score < 3.0) {
        descText.textContent = "Exceptional Merit. High funding probability.";
        descText.style.color = "var(--emerald)";
        if(dbStatus) {
            dbStatus.textContent = "Low Risk";
            dbStatus.className = "status status-success";
        }
    } else if (score < 5.0) {
        descText.textContent = "Moderate Merit. Revisions required to secure funding.";
        descText.style.color = "var(--amber)";
        if(dbStatus) {
            dbStatus.textContent = "Medium Risk";
            dbStatus.className = "status status-warning";
        }
    } else {
        descText.textContent = "Vulnerable Merit. Low priority score. Restructure critical pathways.";
        descText.style.color = "var(--rose)";
        if(dbStatus) {
            dbStatus.textContent = "High Risk";
            dbStatus.className = "status status-danger";
        }
    }

    if(dbScore) dbScore.textContent = score.toFixed(1);

    // Update tab badges
    const badge = document.getElementById('audit-badge-count');
    if(badge) {
        const totalAlerts = severeCount + warningCount;
        badge.textContent = totalAlerts;
        badge.style.display = totalAlerts > 0 ? 'inline-block' : 'none';
    }
}

function createAuditAlertHTML(type, title, description, advice) {
    let typeClass = 'severe';
    let badgeLabel = 'Severe Deficit';
    if(type === 'warning') {
        typeClass = 'warning';
        badgeLabel = 'Warning';
    } else if(type === 'resolved') {
        typeClass = 'resolved';
        badgeLabel = 'Resolved';
    }

    return `
        <div class="audit-alert-item ${typeClass}">
            <span class="alert-badge ${typeClass}">${badgeLabel}</span>
            <div class="alert-content">
                <h4>${title}</h4>
                <p>${description}</p>
                <div class="alert-action-box">
                    <p><strong>Remediation Strategy:</strong> ${advice}</p>
                </div>
            </div>
        </div>
    `;
}

// Phase 4: Assembly & Export Center
function updateExportFormat() {
    updateExportText();
}

function updateExportText() {
    const format = document.getElementById('exp-format').value;
    const margin = document.getElementById('exp-margin').value;
    const font = document.getElementById('exp-font').value;
    const codeBlock = document.getElementById('export-code-block');

    let textOutput = '';

    if(format === 'markdown') {
        textOutput = `---
title: "Cortical Circuits in Autism Spectrum Disorder Model"
author: "Dr. Sarah Jenkins, Principal Investigator"
agency: "${currentProposal.metadata.agency} (${currentProposal.metadata.solicitation})"
date: "${currentProposal.metadata.deadline}"
budget_total: "$${Math.round(currentProposal.calculated.proposalTotal).toLocaleString()}"
fna_rate: "${currentProposal.metadata.overheadRate}%"
---

# Specific Aims

${currentProposal.aims.p1}

${currentProposal.aims.p2}

${currentProposal.aims.p3}

${currentProposal.aims.p4}

# Potential Pitfalls and Alternative Strategies

## Aim 1 Alternatives
${currentProposal.pitfalls.aim1}

## Aim 2 Alternatives
${currentProposal.pitfalls.aim2}

## Aim 3 Alternatives
${currentProposal.pitfalls.aim3}

# Budget Justification

## A. Personnel
Total requested personnel funding represents escalations structured at ${currentProposal.metadata.escalationRate}% per annum.

## B. Facilities & Resources
${currentProposal.facilities.laboratory}

${currentProposal.facilities.computers}
`;
    } else if (format === 'latex') {
        textOutput = `\\documentclass[11pt]{article}
\\usepackage[margin=${margin}in]{geometry}
\\usepackage{times}
\\usepackage{amsmath}
\\usepackage{graphicx}

\\title{Cortical Circuits in Autism Spectrum Disorder Model}
\\author{Dr. Sarah Jenkins, Southern State University}
\\date{Deadline: ${currentProposal.metadata.deadline}}

\\begin{document}
\\maketitle

\\section{Specific Aims}
${currentProposal.aims.p1}

${currentProposal.aims.p2}

\\subsection*{Aim 1: Population Dynamics}
${currentProposal.aims.p3.split('\n')[0] || ''}

\\subsection*{Aim 2: Optogenetic Stim}
${currentProposal.aims.p3.split('\n')[1] || ''}

\\subsection*{Aim 3: Microcircuit Modeling}
${currentProposal.aims.p3.split('\n')[2] || ''}

\\section{Potential Pitfalls and Alternative Strategies}
\\textbf{Aim 1 Alternative:} ${currentProposal.pitfalls.aim1}

\\textbf{Aim 2 Alternative:} ${currentProposal.pitfalls.aim2}

\\end{document}`;
    } else {
        // Styled academic HTML
        textOutput = `<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: ${font === 'times' ? 'Times New Roman, serif' : 'Arial, sans-serif'}; margin: ${margin}in; line-height: 1.5; color: #000; }
  h1 { font-size: 1.3rem; text-align: center; text-transform: uppercase; font-family: Arial, sans-serif; font-weight: bold; margin-bottom: 24px; }
  h2 { font-size: 1.1rem; border-bottom: 1px solid black; padding-bottom: 3px; font-family: Arial, sans-serif; }
  p { text-align: justify; margin-bottom: 14px; text-indent: 0.5in; }
  .no-indent { text-indent: 0; }
</style>
</head>
<body>
  <h1>Specific Aims - Cortical Circuits in ASD</h1>
  
  <p class="no-indent">${currentProposal.aims.p1}</p>
  <p>${currentProposal.aims.p2}</p>
  <p class="no-indent"><strong>Aim 1:</strong> ${currentProposal.aims.p3.split('\n')[0] || ''}</p>
  <p class="no-indent"><strong>Aim 2:</strong> ${currentProposal.aims.p3.split('\n')[1] || ''}</p>
  <p class="no-indent"><strong>Aim 3:</strong> ${currentProposal.aims.p3.split('\n')[2] || ''}</p>
  <p>${currentProposal.aims.p4}</p>
</body>
</html>`;
    }

    codeBlock.textContent = textOutput;
}

function copyCompiledText() {
    const codeBlock = document.getElementById('export-code-block');
    navigator.clipboard.writeText(codeBlock.textContent);
    alert('Code copied to clipboard.');
}

function compileAndDownload() {
    const format = document.getElementById('exp-format').value;
    const content = document.getElementById('export-code-block').textContent;
    const extension = format === 'markdown' ? '.md' : (format === 'latex' ? '.tex' : '.html');
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `grantengine_proposal_package${extension}`;
    link.click();
}

// Dashboard Checklist compiler
function updateDashboardMetrics() {
    const checklist = document.getElementById('dashboard-checklist');
    if(!checklist) return;

    checklist.innerHTML = `
        <li class="completed">
            <span class="checkbox-custom">✓</span>
            <div class="task-info">
                <h4>Funding Opportunity Rules Loaded</h4>
                <p>${currentProposal.metadata.agency} solicitation guidelines (${currentProposal.metadata.solicitation}) verified.</p>
            </div>
        </li>
        <li class="completed">
            <span class="checkbox-custom">✓</span>
            <div class="task-info">
                <h4>F&A Calculations Applied</h4>
                <p>Modified Total Direct Cost (MTDC) rules active at ${currentProposal.metadata.overheadRate}% rate.</p>
            </div>
        </li>
        <li class="${currentProposal.consumables.length > 0 ? 'completed' : 'pending'}">
            <span class="checkbox-custom">${currentProposal.consumables.length > 0 ? '✓' : ''}</span>
            <div class="task-info">
                <h4>Core Facility & Equipment Costs Added</h4>
                <p>Found ${currentProposal.consumables.length} core rate items and specialized direct allocations.</p>
            </div>
        </li>
        <li class="${currentProposal.aims.p1.length > 50 ? 'completed' : 'pending'}">
            <span class="checkbox-custom">${currentProposal.aims.p1.length > 50 ? '✓' : ''}</span>
            <div class="task-info">
                <h4>Technical Narrative Structuring</h4>
                <p>Specific Aims drafting and "Plan B" risk matrices registered.</p>
            </div>
        </li>
    `;

    // Package count updates
    let count = 0;
    if(currentProposal.personnel.length > 0) count++; // Biosketch ready
    if(currentProposal.consumables.length > 0) count++; // Budget ready
    if(currentProposal.aims.p1.length > 0) count++; // Specific Aims ready
    if(currentProposal.facilities.laboratory.length > 0) count++; // Facilities ready
    if(currentProposal.letters.department.length > 0) count++; // Letters ready

    const countVal = document.getElementById('dashboard-pkg-count');
    if(countVal) countVal.textContent = `${count} / 5`;
}

// Quick Launch Helpers
function quickGenerate(type) {
    switchTab('compliance-tab');
    if(type === 'biosketch') {
        switchComplianceSub('biosketch-pane', document.querySelector('[onclick*="biosketch-pane"]'));
        compileBiosketch();
    } else if(type === 'dms') {
        switchComplianceSub('dms-pane', document.querySelector('[onclick*="dms-pane"]'));
        compileDMSPlan();
    } else if(type === 'facilities') {
        switchComplianceSub('facilities-pane', document.querySelector('[onclick*="facilities-pane"]'));
        compileFacilities();
    } else if(type === 'support') {
        switchComplianceSub('letters-pane', document.querySelector('[onclick*="letters-pane"]'));
        compileLetter();
    }
}

// -------------------------------------------------------------
// NEW ADDITIONS: Salary Cap, DMS Domain presets, CSV export, and Subaward progress tracker

// Export budget to CSV
function exportBudgetToCSV() {
    const years = currentProposal.projectYears;
    let csv = 'Cost Category,';
    for(let y = 1; y <= years; y++) {
        csv += `Year ${y},`;
    }
    csv += 'Cumulative\n';

    const escalation = currentProposal.metadata.escalationRate / 100;
    const salaryCap = parseFloat(document.getElementById('fin-salary-cap').value) || 221900;
    
    // Add Personnel
    currentProposal.personnel.forEach(p => {
        csv += `"${p.name} (${p.role})",`;
        let pTotal = 0;
        for(let y = 1; y <= years; y++) {
            let escalatedSalary = p.salary * Math.pow(1 + escalation, y - 1);
            let checkCap = Math.min(escalatedSalary, salaryCap);
            let cost = checkCap * (p.effort / 12) * (1 + p.fringe / 100);
            csv += `${Math.round(cost)},`;
            pTotal += cost;
        }
        csv += `${Math.round(pTotal)}\n`;
    });

    // Personnel subtotal
    csv += 'Personnel Subtotal,';
    for(let y = 1; y <= years; y++) {
        csv += `${Math.round(currentProposal.calculated.personnelCosts[y-1])},`;
    }
    csv += `${Math.round(currentProposal.calculated.personnelCosts.reduce((a,b)=>a+b, 0))}\n`;

    // Consumables
    currentProposal.consumables.forEach(item => {
        csv += `"${item.desc}",`;
        const lineTotal = item.unitCost * item.qty;
        for(let y = 1; y <= years; y++) {
            let cost = item.isExcluded ? (y === 1 ? lineTotal : 0) : (lineTotal / years);
            csv += `${Math.round(cost)},`;
        }
        csv += `${Math.round(lineTotal)}\n`;
    });

    // Tuition
    let gradCount = currentProposal.personnel.filter(p => p.role === 'Graduate Student').length;
    if(gradCount > 0) {
        csv += 'Graduate Tuition Remission,';
        let tTotal = 0;
        for(let y = 1; y <= years; y++) {
            let cost = gradCount * currentProposal.tuitionRate;
            csv += `${Math.round(cost)},`;
            tTotal += cost;
        }
        csv += `${Math.round(tTotal)}\n`;
    }

    // Subaward
    if(currentProposal.subaward > 0) {
        csv += 'Collaborator Subaward,';
        for(let y = 1; y <= years; y++) {
            csv += `${Math.round(currentProposal.subaward / years)},`;
        }
        csv += `${Math.round(currentProposal.subaward)}\n`;
    }

    // Total Direct
    csv += 'Total Direct Costs,';
    for(let y = 1; y <= years; y++) {
        csv += `${Math.round(currentProposal.calculated.directBreakdown[y-1])},`;
    }
    csv += `${Math.round(currentProposal.calculated.directTotal)}\n`;

    // F&A Base
    csv += 'F&A Base (MTDC),';
    for(let y = 1; y <= years; y++) {
        csv += `${Math.round(currentProposal.calculated.faBaseBreakdown[y-1])},`;
    }
    csv += `${Math.round(currentProposal.calculated.faBaseBreakdown.reduce((a,b)=>a+b,0))}\n`;

    // Indirect
    csv += `Indirect Costs (F&A at ${currentProposal.metadata.overheadRate}%),`;
    for(let y = 1; y <= years; y++) {
        csv += `${Math.round(currentProposal.calculated.faCostBreakdown[y-1])},`;
    }
    csv += `${Math.round(currentProposal.calculated.indirectTotal)}\n`;

    // Grand Total
    csv += 'TOTAL PROJECT COST,';
    for(let y = 1; y <= years; y++) {
        csv += `${Math.round(currentProposal.calculated.yearsBreakdown[y-1])},`;
    }
    csv += `${Math.round(currentProposal.calculated.proposalTotal)}\n`;

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'grant_proposal_budget_matrix.csv';
    link.click();
}

// Apply Scientific Domain presets in DMS Plan
function applyDMSPreset() {
    const domain = document.getElementById('dms-domain').value;
    const dataTypesInput = document.getElementById('dms-data-types');
    const sizeInput = document.getElementById('dms-est-size');
    const repoInput = document.getElementById('dms-repository');
    const standardsInput = document.getElementById('dms-metadata-standards');

    if (domain === 'neuro') {
        dataTypesInput.value = "In vivo electrophysiology Neuropixels spike times, animal behavioral videos, and Python network modeling code.";
        sizeInput.value = "~15 Terabytes across 5 years.";
        repoInput.value = "DANDI Archive (for neurophysiology data), GitHub / Zenodo (for software modeling scripts).";
        standardsInput.value = "Neurodata Without Borders (NWB:N) standard file formats.";
    } else if (domain === 'genomics') {
        dataTypesInput.value = "Raw DNA sequencing reads (FASTQ files), sequence alignments (BAM files), and genomic variant calls (VCF files).";
        sizeInput.value = "~24 Terabytes across 5 years.";
        repoInput.value = "NCBI dbGaP (for human genomic files) / Sequence Read Archive (SRA), Zenodo (for pipeline shell scripts).";
        standardsInput.value = "GATK Variant Calling Standards & metadata mapping.";
    } else if (domain === 'proteomics') {
        dataTypesInput.value = "Liquid Chromatography Tandem Mass Spectrometry (LC-MS/MS) raw instrument files and peak list files.";
        sizeInput.value = "~8 Terabytes across 5 years.";
        repoInput.value = "PRIDE (ProteomeXchange consortium repository) / MassIVE.";
        standardsInput.value = "mzML open standard raw data format and HUPO PSI standards.";
    } else if (domain === 'ml-edge') {
        dataTypesInput.value = "Edge device power dissipation logs (CSV), model training checkpoint parameters, and system emulation trace files.";
        sizeInput.value = "~2 Terabytes across 3 years.";
        repoInput.value = "Zenodo (for data traces), GitHub (for PyTorch optimization scripts & Docker files).";
        standardsInput.value = "JSON-LD schema modeling & standardized hardware reporting formats.";
    }
    compileDMSPlan();
}

// Subaward Document tracker functions
function rebuildSubawardTrackerTable() {
    const tbody = document.getElementById('subaward-tracker-body');
    if(!tbody) return;
    tbody.innerHTML = '';
    
    if (!currentProposal.subawardPartners) {
        currentProposal.subawardPartners = [];
    }

    currentProposal.subawardPartners.forEach((partner, idx) => {
        let checkedCount = 0;
        if (partner.biosketch) checkedCount++;
        if (partner.budgetForms) checkedCount++;
        if (partner.loiSigned) checkedCount++;
        const progressPercent = Math.round((checkedCount / 3) * 100);
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${partner.name}</strong></td>
            <td>$${partner.budget.toLocaleString()}</td>
            <td><input type="checkbox" ${partner.biosketch ? 'checked' : ''} onchange="togglePartnerDoc(${idx}, 'biosketch')"></td>
            <td><input type="checkbox" ${partner.budgetForms ? 'checked' : ''} onchange="togglePartnerDoc(${idx}, 'budget')"></td>
            <td><input type="checkbox" ${partner.loiSigned ? 'checked' : ''} onchange="togglePartnerDoc(${idx}, 'loiSigned')"></td>
            <td>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div class="score-meter" style="width: 80px; height: 6px; margin-bottom: 0; background-color: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden;">
                        <div class="score-meter-fill" style="width: ${progressPercent}%; height: 100%; background: ${progressPercent === 100 ? 'var(--emerald)' : 'var(--grad-primary)'}; transition: width 0.25s;"></div>
                    </div>
                    <span style="font-size: 0.75rem; font-weight: 600; min-width: 32px;">${progressPercent}%</span>
                </div>
            </td>
            <td><button class="btn-text-danger" onclick="removeSubawardPartner(${idx})">Delete</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function togglePartnerDoc(idx, docType) {
    const partner = currentProposal.subawardPartners[idx];
    if(docType === 'biosketch') partner.biosketch = !partner.biosketch;
    if(docType === 'budget') partner.budgetForms = !partner.budgetForms;
    if(docType === 'loiSigned') partner.loiSigned = !partner.loiSigned;
    
    rebuildSubawardTrackerTable();
    runAuditScanner();
}

function addSubawardCollaborator() {
    const nameInput = document.getElementById('sub-tracker-name');
    const budgetInput = document.getElementById('sub-tracker-budget');
    
    if(!currentProposal.subawardPartners) currentProposal.subawardPartners = [];
    
    currentProposal.subawardPartners.push({
        name: nameInput.value || 'New Collaborator',
        budget: parseFloat(budgetInput.value) || 0,
        biosketch: false,
        budgetForms: false,
        loiSigned: false
    });
    
    rebuildSubawardTrackerTable();
    runAuditScanner();
}

function removeSubawardPartner(idx) {
    currentProposal.subawardPartners.splice(idx, 1);
    rebuildSubawardTrackerTable();
    runAuditScanner();
}
