+++
title = "Guideline for Secure HIS Design, Updating and Use"
date = 2026-12-05T00:01:00+08:00
slug = "his-security-guideline-20261205"
tags = ["Capstones"]
draft = false
+++

{{< guideline-index >}}

## 1. Purpose

This guideline provides a framework for protecting patient information and managing cybersecurity risks when hospital information systems handle device-originated information, including exchanges with external AI services. It supports secure design, updating and operation across electronic interfaces, scanning and manual-entry workflows.

This document is a non-binding, adaptable hospital guideline written primarily for Hong Kong healthcare settings, incorporating international regulatory and technical comparisons (FDA, EU MDR, NMPA and IMDRF) where relevant to procurement, integration and cross-border operations. Independently applicable statutory duties retain their legal force.

### 1.1 Intended users

| Group | Principal application |
|:--|:--|
| **Hospital management** | Governance, role allocation, residual-risk acceptance, management review, resource and replacement decisions, and external-notification oversight. |
| **HIS developers and system integrators** | Design and implementation of safeguards for interfaces, imports and manual entry. |
| **Medical-device system and software developers** | Accurate outputs for the intended use, with source information and context for electronic or printed records. |
| **Hospital IT and security teams and system administrators** | Configuration, access management, maintenance, monitoring and updates. |
| **Clinical, administrative and medical-records staff** | Authorised entry, use and disclosure; preservation of patient association and source; recognition and reporting of problems. |

### 1.2 How to use this guideline

Sections 2–3 establish the scope and principles. For a new deployment or major change, assessment should proceed from the system description and risks through safeguards, verification and lifecycle management. Section 4.5 connects these activities to responsibilities and evidence.

| Reader | Main reading route |
|:--|:--|
| Hospital management | Governance and responsibilities in [Section 4](#4-roles-and-responsibilities), risk and privacy decisions in [5.4.4](#544-illustrative-impact-and-response-priority-guidance) and [5.5](#55-privacy-assessment-and-patient-rights), acceptance in [7.2](#72-verification-and-acceptance), and management review, legacy replacement and incidents in [8.1.3](#813-conduct-management-review) and [8.4–8.5](#84-vulnerability-patch-and-support-management). |
| HIS developers and integrators | Workflow definition in [Section 5](#5-defining-the-system-and-its-intended-use), safeguards in [Section 6](#6-safeguards-for-system-design-and-operation), acceptance in [Section 7](#7-verification-and-acceptance), and change and recovery in [Section 8](#8-lifecycle-management). |
| Medical-device developers and suppliers | Responsibilities in [Section 4](#4-roles-and-responsibilities), procurement evidence in [5.6](#56-procurement-and-pre-deployment-security-assessment), interfaces and acceptance in Sections 6–7, and support and incident cooperation in [8.4–8.5](#84-vulnerability-patch-and-support-management). |
| Hospital IT and security teams and administrators | Permissions in [4.3](#43-permissions-and-approval-boundaries) and [5.3.4](#534-record-who-is-authorised-to-do-what), safeguards in Section 6, and monitoring, change, recovery and response in Section 8. |
| Clinical, administrative and medical-records staff | Duties and emergency access in Section 4, permitted handling in [5.3](#53-data-classification-and-handling-requirements), relevant activities in [6.2–6.6](#62-data-acquisition), and reporting and downtime in [8.5](#85-security-incidents-and-clinical-continuity). |

Section 9 provides definitions and references. Annex A illustrates application. Brief reminders at later stages explain recurring controls before referring to their primary sections.

## 2. Scope

The guideline covers the HIS, medical-device systems supplying information to it, and their electronic and manual information-transfer routes throughout design, deployment, operation, updating, maintenance and retirement.

### 2.1 Systems and information-transfer routes

**HIS** means the computerised hospital information system supporting clinical and administrative information management.

An **electronic connection** allows a device and the HIS to exchange information directly or through intermediary systems, in one or both directions.

An **information-transfer route** includes electronic connections, removable storage, scanning and manual entry. Scanning or transcribing a printed output transfers information without electronically connecting the source device to the HIS.

Device-originated information is within scope when supplied to or entered into the HIS. This includes relevant handling of printed outputs and removable media before entry. Scanned copies, transcribed findings and clinical interpretations should remain distinguishable from original device outputs.

### 2.2 Activities and boundaries

The guideline addresses acquisition, processing, storage, exchange and exposure, combining technical safeguards with responsibilities and operating procedures. Each workflow should identify its devices, systems, people, media and routes, including planned or established external AI connections.

Selected outputs should use a defined structure that preserves meaning, integrity and traceability while limiting disclosure to the approved purpose. Existing HIS storage may be retained; FHIR or another suitable exchange specification may be used independently of the underlying database model.

Verification concerns faithful information handling and preservation of patient, examination and time associations. Clinical accuracy of source observations, diagnostic AI development and clinical-performance evaluation fall under separate processes. Device developers remain responsible for output accuracy for the intended use. A faithfully preserved report represents the recorded examination; its relevance to a later clinical decision requires separate assessment.

For home-use, wearable and remote-monitoring devices, the boundary begins at the hospital's receiving interface, including contracted clouds or gateways. The assessment should cover original source, patient association, timing, missing information and transfer-failure responsibilities. Hospital-managed extensions to home-device operation or home-network security should have defined support responsibilities, risk assessment and acceptance evidence.

### 2.3 Regulatory applicability and comparison

The hospital should maintain an applicability assessment for each device, software function and workflow, identifying intended purpose, device status, markets, responsible legal entities and applicable requirements. Connection to the HIS alone does not determine device status.

This guideline recommends hospital controls; independently applicable legal duties retain their legal force. Manufacturer obligations and hospital procurement, integration and operating responsibilities should be distinguished. Definitions and illustrative benchmarks should be interpreted within this scope, with sources identified in [Section 9.2](#92-references).

| Framework | Regulatory or guidance basis | Hospital application and evidence |
|:--|:--|:--|
| United States — FDA | FD&C Act §524B covers sponsors of specified premarket submissions for statutorily defined **cyber devices**. It requires a postmarket vulnerability plan with coordinated disclosure, cybersecurity assurance and update processes, and an SBOM. FDA's February 2026 premarket and December 2016 postmarket guidance provide nonbinding recommendations. | Manufacturer evidence should cover security architecture, threats and risks, testing, SBOM, supported configuration and vulnerability and patch arrangements. Market authorisation should be followed by local deployment acceptance under Section 5.6. |
| European Union — MDR | Regulation (EU) 2017/745, Annex I 17.2 covers software lifecycle, risk management including information security, and verification and validation; 17.4 covers minimum hardware, network and IT-security requirements; 18.8 addresses unauthorised access affecting intended functioning. MDCG 2019-16 Rev. 1 provides nonbinding lifecycle guidance. | The hospital should assess its environment against the manufacturer's minimum requirements and security instructions, resolving incompatibilities before connection. |
| Mainland China — NMPA | The 2022 cybersecurity registration-review guidance, CMDE Notice No. 7, covers Class II and III standalone software and software-containing devices, including IVD devices, with electronic exchange, remote access or control, or user access. Exchange includes networks and storage media. The guidance is nonbinding. | Applicable registration and security evidence should address the operating environment, access, exchange, updates, medical-data isolation in remote maintenance, end-of-life and end-of-service (EOL/EOS) support milestones, and limitations. Manufacturer-notified changes should be reassessed locally. |
| International — IMDRF | N60 (2020), N70 (2023) and N73 (2023) address lifecycle cybersecurity, legacy devices and SBOMs respectively. Legal effect depends on jurisdictional adoption. | A common supplier evidence set may support procurement, vulnerability management and support planning; gaps against market-specific requirements should remain identifiable. |

For Hong Kong, the applicability assessment should cover the PDPO under Section 5.5 and any designation under the Protection of Critical Infrastructures (Computer Systems) Ordinance, Cap. 653. Healthcare-sector membership alone establishes neither operator designation nor the scope of critical computer systems. Incident duties are addressed in Section 8.5.

Hong Kong's MDACS provides voluntary device and trader listing and post-market monitoring, as confirmed by the Government's 11 November 2026 reply. Department of Health procurement requires applicable purchases to be listed from 23 March 2026. Each institution should establish its purchasing requirements and obtain relevant listing and supplier evidence before local acceptance (see the MDACS references in Section 9.2).

**Changes to connected devices.** Patches, endpoint agents and configuration changes should be assessed against the manufacturer's supported and validated configuration, intended purpose, safety, performance and regulatory responsibilities. FDA indicates that changes solely strengthening cybersecurity without other device impact are unlikely to require premarket submission. MDR Article 16(1)(b)–(c) addresses changed intended purpose and modifications that may affect compliance, potentially placing manufacturer obligations on the modifying party under the Article's conditions. NMPA distinguishes major cybersecurity updates affecting safety or effectiveness from minor updates controlled through the quality system; recall-related changes follow separate rules. The actual change should receive manufacturer and regulatory assessment and hospital change control (see [Section 8.4](#84-vulnerability-patch-and-support-management)).

**Software and AI applicability.** **Software as a Medical Device (SaMD)** performs a medical purpose without being part of a hardware medical device. Qualification should consider each function, the manufacturer's intended purpose, proposed hospital use and jurisdiction. Hosting platform, AI technology and labels such as documentation aid or decision support are insufficient by themselves. FDA excludes certain clinical decision-support functions when statutory criteria are met; MDCG 2019-11 Rev. 1 explains EU qualification and classification under the MDR and IVDR. Deployment should have relevant supplier authorisation or conformity evidence, defined use limits and local approval, including the clinical-governance evidence in Section 6.5.5. IMDRF N10 terminology supports assessment but does not confer market authorisation.

### 2.4 Standards and management arrangements

Hospital information-security and quality-management arrangements should govern ownership, risk, change and effectiveness review. IEC 80001-1:2021 addresses connected health-IT risks to safety, effectiveness and security before, during and after connection. ISO 27799:2025 provides healthcare controls based on ISO/IEC 27002:2022; ISO/IEC 27001:2022 and Amendment 1:2024 provide information-security management-system requirements.

These references use public scope statements. Conformity assessment requires the applicable full texts; the corresponding sources are listed in [Section 9.2](#92-references).

## 3. General Principles

Security and appropriate information handling should be incorporated into new hospital information systems and changes to existing systems. Development should begin with defined intended uses, information flows and protection objectives. The following principles apply to electronic transfers and to workflows involving people, paper or removable media.

1. **Access and disclosure should be purpose-based.** Permissions should reflect the responsibilities of identified users and services and the information necessary for an authorised task. Permission to read or amend information should be distinguished from permission to release it. A technical connection or the ability to enter or transmit information does not establish authorisation. Actions should proceed only when the required authorisation and conditions have been confirmed. If routine checks fail or cannot be completed, the action should be blocked or held; urgent clinical access follows the approved emergency route in Section 4.3.

2. **Information handling should preserve meaning, integrity and source.** Electronic transfer, scanning, transcription, selection and transformation should preserve the information and context required for the intended purpose, including patient association and source. Copies, corrections and clinical interpretations should be distinguishable from original device outputs. Missing information and transformations should be explicit, and mappings between storage and exchange representations should be defined and verified.

3. **Technical safeguards and operating procedures should be designed together.** Responsibilities should cover each information-transfer route, including manual handovers and entry into the HIS. System controls, procedures and training should support authorised workflows, traceability and detection of handling errors or inappropriate disclosure.

4. **Controls should be justified, verified and maintained throughout the lifecycle.** Safeguards and verification should reflect identified risks, including risks from manual handling. Controls should be evaluated against defined objectives before deployment and reviewed when systems, transfer routes, data mappings, external services or intended uses change.

## 4. Roles and Responsibilities

Responsibilities connect approved handling rules in Section 5, safeguards in Section 6, acceptance in Section 7 and lifecycle activities in Section 8. Each participant should understand the duties and conditions attached to their access.

### 4.1 Allocation and coordination of responsibilities

Hospital management should appoint an accountable manager and coordinator for the defined scope. Each workflow should have a clinical or operational owner and designated approval authority. Clinical representatives should define intended tasks and information needs, with contributions from operational users, technical teams and suppliers.

| Function | Responsibility in the authorisation and risk-management workflow |
|:--|:--|
| Accountable manager | Approval of responsibilities and delegated authority; resolution of escalated decisions. |
| Coordinator | Maintenance of assignments, approved permissions and links to risk records. |
| Workflow owner | Definition of tasks and handling requirements; risk identification and maintenance after change. |
| Authorising role | Approval, amendment, suspension and withdrawal of permissions, including release and exceptional handling. |
| Technical implementer | Implementation of approved rules and reporting of gaps; developers provide supporting functionality. |
| Reviewer | Independent review where required, covering permissions, traceability, discrepancies and corrections. |

These functions may be assigned to existing posts, teams or committees. Combined assignments should preserve accountability, deputies and the required independence of review. The allocation should identify who can accept residual risk, authorise use or restoration, coordinate incidents and arrange legal or regulatory advice and external notification.

The security lead should oversee threats and vulnerabilities; the privacy lead should oversee lawful handling and patient requests; the incident lead should coordinate containment and clinical continuity. Biomedical engineering and procurement should coordinate device compatibility, supplier evidence and support. Delegated work should have a defined scope and accountable hospital contact, including out-of-hours arrangements.

Each gateway or intermediary should have a hospital owner and agreed IT, biomedical-engineering and supplier responsibilities for patches, privileges, queues, retries and incidents. Supplier operation should remain subject to hospital oversight.

**Documentation.** Decisions and activities should be documented sufficiently to establish responsibility, authority, scope, timing, rationale, evidence, outcome and follow-up. Records should link the affected workflow, configuration or information version to the relevant permission, risk, action and review. Uncertainty, outstanding work, deadlines and closure should remain identifiable; corrections should preserve earlier evidence. Documentation may use linked existing registers and system records, with detail proportionate to risk and complexity. The specific clinical, technical and legal evidence identified in later sections remains necessary. Audit-event and timestamp requirements are defined in Section 6.1.2.

**Training and competency.** Workflow owners should arrange training before assignment, after relevant changes and at approved refresher intervals. Coverage should include permissions, patient and source checks, paper handling, phishing, suspicious device behaviour, incident reporting and approved AI use. Competency—the ability to perform the assigned procedure correctly—should be demonstrated and gaps resolved. Clinical and technical teams should exercise emergency access and downtime arrangements periodically and follow up lessons. HHS workforce goals and NIST AT-2–AT-4 support these expectations (see Section 9.2).

### 4.2 Responsibilities of participating groups

Permissions should follow documented duties, hospital credentialing and clinical-documentation policies. Viewing, amendment and release require distinct authority. Corrections outside a person's remit should be referred to the responsible clinical or operational owner.

Actions should be attributable to the individual and role used, including where one person holds several roles. Developers' design and testing responsibilities should be distinguished from administrators' operation and recovery duties. Technical and supplier access to production systems, patient data or elevated privileges should have task-specific approval and review.

Device developers and receiving-system developers or integrators should agree interface responsibilities and demonstrate preservation and correct interpretation of transmitted information.

### 4.3 Permissions and approval boundaries

**Authorisation** is permission granted by a designated authority for an identified person, role or service to perform specified operations on information for a defined purpose under stated conditions. The authority should act within its delegated remit. An operation is authorised only under a current approved rule, a valid assignment and satisfied conditions.

**Authentication** establishes identity. **Validation** establishes through documented evidence that a system or process meets requirements for its intended use. Neither alone grants permission.

The permission model is:

**Role or service → information → permitted activity and operation → purpose → conditions.**

The requesting user or service is the **subject**, and the information is the **object**. A role represents an assigned duty; conditions determine when that duty permits an action. **Least privilege** limits access to task needs; **separation of duties** provides independent approval or review where required. These concepts are supported by NIST SP 800-53 and SP 800-162, Section 2.2 (see Section 9.2).

Rules should distinguish viewing, creation or amendment, export preparation, release approval and transmission. The authorising role should approve the information, recipients and conditions; IT should implement the rules, supported by developers. The coordinator should maintain links to approval and current individual or service assignments (see Sections 4.4 and 5.3.4).

Routine operations may proceed under standing approval without individual manual approval. Clinical viewing rules should accommodate approved on-call coverage, consultations, handovers and transfers, using duty evidence such as rosters or attributable referrals. An outdated patient-assignment field should not be the sole access test. Inappropriate browsing should be monitored and investigated; monitoring cannot supply missing authority.

Where neither an approved rule nor alternative duty evidence establishes authority, the action should be blocked or held for escalation. This includes unapproved external release, bulk or AI exports, administrative changes, device connections and restricted record compartments. Exceptions should have defined scope, duration and review.

**Emergency access (break-glass).** Where delay endangers care, designated clinical users may invoke a pre-authorised, limited override. It should require attributable identity and a recorded reason, restrict available records and operations, expire after the approved period or emergency, generate a review alert and preserve protected audit evidence. Independent review of the reason and subsequent actions should have a defined deadline. Emergency access should not enable unrestricted export or AI submission. Loss of the HIS or authentication service should activate the downtime procedure in Section 8.5.3.

The account and permission procedure should cover request, approval, configuration, review and removal, with defined review intervals and action times. Changed duties, purposes, systems, recipients, departures and expiry should trigger timely amendment or withdrawal. Effective decisions and implementation should be communicated and verified against the resulting access. Incorrect rules, implementation errors and delayed withdrawal should inform the risk assessment.

### 4.4 Automated services and external connections

Each automated service, including AI, should have an accountable owner, distinguishable identity and approved permissions for information, operations, recipients and purpose. Processing and release authority should be explicit, and material changes or problems should reach the authorising role.

External-service agreements should allocate permitted handling, access, retention, onward disclosure, traceability, incident and change responsibilities between the hospital and provider. An identified hospital role should oversee performance within the system boundaries and activities in Section 5.

### 4.5 Responsibility and control summary

The coordinator should map these functions to assigned people or teams and deputies. The matrix identifies the evidence needed for decisions; combined functions retain the review arrangements in Section 4.1.

| Lifecycle activity | Coordinating owner and approval | Main sections | Core evidence |
|:--|:--|:--|:--|
| Define or revise a workflow | Workflow owner; authorising role | [5.1–5.4](#51-definitions-of-data-handling-activities), [4.3](#43-permissions-and-approval-boundaries) | Boundary, flows, permissions, risks and owners. |
| Assess privacy and external services | Privacy lead and workflow owner; designated authority | [5.5](#55-privacy-assessment-and-patient-rights), [4.4](#44-automated-services-and-external-connections), [6.5.5](#655-controlled-gateway-for-external-ai-services) | Applicability and impact assessment, data selection and provider terms. |
| Procure and prepare deployment | Procurement, biomedical engineering, security and clinical owners; acceptance authority | [5.6](#56-procurement-and-pre-deployment-security-assessment), [7](#7-verification-and-acceptance) | Supplier and inventory evidence, SBOM, support, risks and acceptance. |
| Configure safeguards and train users | Technical implementer and workflow owner; reviewer | [6](#6-safeguards-for-system-design-and-operation), [4.1](#41-allocation-and-coordination-of-responsibilities) | Configuration, procedures, competency and verification. |
| Authorise use or close findings | Acceptance and closure authorities within their respective remits | [7.2](#72-verification-and-acceptance), [7.3](#73-corrective-action) | Criteria, findings, corrective action, reverification and decisions. |
| Monitor, change and maintain | Security, biomedical engineering and workflow owner; change and acceptance authorities | [8.1–8.4](#81-ongoing-monitoring-and-management-review) | Reviews, priorities, approved changes, rollback and support decisions. |
| Respond and maintain care | Incident, clinical and privacy leads; notification and restoration owners | [8.5](#85-security-incidents-and-clinical-continuity) | Incident evidence, containment, notifications, downtime reconciliation and recovery. |
| Retain, migrate and retire | Record owner, IT and biomedical engineering; disposal or release authority | [6.4.3](#643-retention-periods-and-controlled-disposal), [8.3](#83-archiving-migration-and-retirement) | Retention and holds, migration acceptance, copy reconciliation and sanitisation. |

**Site-dependent parameters for local hospital approval.** Consistent with an adaptable hospital guideline, the following operational parameters should be defined and approved locally before deployment:

| Parameter | Local decision required | Primary section |
|:--|:--|:--|
| Response-priority deadlines (P1–P3) | Maximum times for triage, interim protection, remediation and escalation. | [5.4.4](#544-illustrative-impact-and-response-priority-guidance), [8.4](#84-vulnerability-patch-and-support-management) |
| Emergency (break-glass) limits | Override duration, scope limits and independent post-event review deadline. | [4.3](#43-permissions-and-approval-boundaries) |
| Account and permission review intervals | Periodic review cycles and withdrawal action times for departures or role changes. | [4.3](#43-permissions-and-approval-boundaries) |
| Clinical recovery objectives (RTO/RPO) | Approved service-restoration times and tolerable data-loss intervals by clinical priority. | [6.4.1](#641-reliable-storage-separate-copies-and-recovery), [8.5.3](#853-maintain-care-during-downtime-and-reconcile-recovery) |
| Local statutory and purchasing applicability | Institutional Cap. 653 designation status, MDACS or institutional purchasing rules and applicable retention schedules. | [2.3](#23-regulatory-applicability-and-comparison), [6.4.3](#643-retention-periods-and-controlled-disposal) |

## 5. Defining the System and Its Intended Use

The system description should identify each workflow's purpose, components, participants, sources, outputs, storage and transfer routes within Section 2.1's boundary. Activities, permissions and risks should be linked to the responsibilities in Section 4. Sending and receiving events should remain traceable under Section 6.1.2.

### 5.1 Definitions of data-handling activities

The following definitions apply throughout this guideline.

**Data acquisition**

The capture or recording of observations, measurements or entered information into the system, distinguished from later receipt of existing information.

**Data processing**

Operations that transform, analyse or derive information. Processing may involve several components and may preserve its input while producing a separate output.

**Data storage**

Retention within a system or medium for subsequent access or use, including backup, archiving and eventual disposal.

**Data exchange**

Electronic transfer between systems or components, internally or across the defined system boundary.

**Data exposure**

Making information available for a person to see, hear or otherwise perceive. Availability, actual observation and understanding are distinct, whether exposure is authorised or unauthorised.

Annex A.1 illustrates the five activities.

### 5.2 Relationship between activities

Activities may combine, repeat or occur at different times. Source information should remain linked to copies, amendments and derived outputs across participating systems and people. Storage may continue during processing or exchange; exchange may enable subsequent exposure.

Original acquisition time should remain distinct from receipt. For HIS-exchanged warnings, evidence should distinguish generation, transmission, receipt, presentation where demonstrable, and acknowledgement. An acknowledgement does not establish hearing or clinical response. Annex A.1 illustrates the activity relationships.

#### 5.2.1 Digital fingerprints and processing records

A **digital fingerprint** is calculated from digital content using a hash algorithm. The same algorithm applied to exactly the same content produces the same value. Comparison supports detection of changes in the covered content; a different value indicates a difference in that content (NIST FIPS 180-4, Section 9.2).

A **processing or change record** explains the handling of identified information and links amendments or outputs to their sources. It explains intended differences; protected fingerprints help detect unexplained differences where selected. Risk-based selection, version binding and supporting evidence are addressed in [Section 6.1.2](#612-integrity-timestamps-and-traceability). Annex A.2 illustrates comparison during encrypted transfer.

### 5.3 Data classification and handling requirements

Classification should connect information and its protection needs to approved handling across the five activities. The NIST Privacy Framework's inventory, governance and data-processing outcomes support this approach (see Section 9.2).

#### 5.3.1 Describe the information and its protection needs

Each data set or workflow should have an assessment covering the following elements.

| Element | Assessment content |
|:--|:--|
| Information and source | Data elements, source, affected individuals and links to original or derived records. |
| Purpose and participants | Intended purpose, owner, systems, users, services and providers. |
| Activities and authority | Permitted activities and the roles or services authorised to perform them. |
| Protection needs | Separate consequences of disclosure, improper alteration or destruction, and unavailability. |
| Handling conditions | Approvals, recipients, necessary data, retention, disposal and supporting evidence. |

**Confidentiality** protects against unauthorised disclosure; **integrity** protects against improper alteration or destruction; **availability** concerns timely, reliable access. These dimensions should be assessed separately. FIPS 199 provides the impact concepts adapted in [Section 5.4.4](#544-illustrative-impact-and-response-priority-guidance).

#### 5.3.2 Establish requirements for each activity

The approved workflow should establish the following requirements and any additional authority needed for a new purpose.

| Activity | Handling requirement |
|:--|:--|
| Acquisition | Necessary information and source, with checks for correct patient or record association. |
| Processing | Permitted operations, purpose and responsible roles, with links between inputs, changes and outputs. |
| Storage | Approved locations, retention and responsibility, including backup, restoration, archiving and disposal. |
| Exchange | Sending and receiving endpoints, recipients, selected information, purpose, approval and transfer evidence. |
| Exposure | Intended audience, task, content and means of presentation, including displays, documents and audible outputs. |

Permissions should be recorded under Section 5.3.4 and reviewed when purposes, duties, systems or recipients change. Sections 6–7 address implementation and verification.

#### 5.3.3 Apply the requirements to hospital information

Categories may overlap. Their handling conditions should be applied to the actual information, purpose and duties approved under Section 4.

| Information | Purpose and permitted processing | Handling conditions |
|:--|:--|:--|
| Patient identification and contact data | Identification, matching, contact maintenance and correction within assigned duties. | Patient and encounter links should be preserved; exchange and exposure should be limited to task needs, with corrections traceable. |
| Clinical data, including device recordings and interpretations | Analysis, reporting and clinical amendment within the approved workflow. | Sources and derived results should remain linked; interpretations and amendments should be attributable, with history preserved and recipients defined by clinical need. |
| Workflow coordination and approved secondary-use extracts | Association of examinations with encounters and orders; necessary administrative extracts. | Source and patient links should remain intact. Billing or claims extracts require their own purpose and release authority. |
| System and access-management data | Approved identity, permission and configuration management. | Approval should be distinct from implementation, with task-limited technical access and traceable changes. |
| Audit and security records | Event review, correlation and investigation by assigned security, quality or audit roles. | Chronology and earlier evidence should be protected, with restricted access, approved retention and attributable annotations. |

Different information within one workflow may require different permissions, recipients and retention. A new purpose should trigger reassessment of authority and handling. Security labels, where used, should have defined meanings and associated controls. Annex A.3 illustrates these boundaries.

#### 5.3.4 Record who is authorised to do what

**Role-based access control (RBAC)** assigns permissions to job roles and users to those roles. Approved hospital-wide templates linked to credentialing and current duties may supply common permissions; workflow records may reference the applicable revision and describe differences.

The following information may be distributed across linked registers and configuration records. It should be available before use and preserve the authority in force at the time of each action.

| Element | Permission evidence |
|:--|:--|
| Rule reference | Identifier and revision linked to the workflow and owner. |
| Role or service | Assigned role or service linked to identity records. |
| Information | Covered records, fields or subset, including patients or encounters where relevant. |
| Activity and operation | The activity and permitted action, such as viewing, amendment or transmission. |
| Purpose and conditions | Task, duty or care relationship, systems, recipients, retention, time limits and additional approvals. |
| Approval and validity | Authority, effective period and subsequent amendment, suspension or withdrawal. |
| Implementation and condition checks | Implementing procedure and configuration, responsible implementer, condition-evidence sources and verification. |
| Supporting records | Evidence of handling and outcome, linked under Section 4.1. |

Each action should have a current rule and evidence of satisfied conditions, including approved alternative duty evidence for clinical coverage. Missing evidence should trigger assessment and, where authority remains unestablished, the holding or emergency route in [Section 4.3](#43-permissions-and-approval-boundaries).

Explicit limits should govern device interfaces, automated services, vendor access, external gateways, elevated privileges and other exceptional or higher-risk functions. Templates may support these rules, provided task-specific patient-data scope, recipients, conditions and approval remain identifiable. Annex A.3 illustrates permission records.

### 5.4 Risk identification

Risk identification should examine the appropriateness of the rules themselves, their implementation and the consequences of failure or misuse across all five activities.

#### 5.4.1 Examine authorisation and handling failures

Three questions should guide assessment:

1. Could unauthorised handling proceed through excessive permissions, misuse, an unintended recipient or access remaining after withdrawal?
2. Could authorised handling be wrongly blocked or delayed, affecting necessary work?
3. Could authorised handling occur incorrectly, damaging information, patient association, traceability or availability?

Assessment should include electronic interfaces, manual entry, paper and removable media, considering human error, system failure, outdated rules and responsibility gaps. Annex A.4 illustrates these questions.

#### 5.4.2 Record and follow up each risk scenario

Each scenario should be linked to the workflow, information, activities and applicable permission-rule revision. Its causes or conditions, consequences, existing safeguards and gaps should be assessed separately for confidentiality, integrity and availability, including effects on safe care.

The workflow owner should coordinate clinical, operational and technical review. Deficient approval scope should reach the authorising role; implementation defects should reach the technical implementer. Resulting changes should be communicated, verified and linked to the original finding.

The risk record should connect the required protection outcome to safeguards and acceptance evidence in Sections 6–7 and be updated from operational findings. Documentation follows Section 4.1; prioritisation follows Section 7.4.2. This approach draws on the NIST Privacy Framework, with examples in Annex A.4.

#### 5.4.3 Model threats across trust boundaries

A **trust boundary** marks a change in the identities, systems or protections on which a workflow relies. Threat modelling should map these boundaries across devices, HIS and identity services, administrative tools, supplier connections, removable media and external gateways.

Assessment should consider stolen credentials, malicious insiders, compromised suppliers, vulnerable software, phishing, malware and ransomware. Consequences include disclosure, altered results, loss of monitoring, interruption and destruction of recovery capability.

A structured method such as **STRIDE** may examine spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. Each threat should connect its asset, entry conditions and consequences to controls and tests, alongside the handling-error assessment. Manufacturer evidence should inform the hospital model, which should be reviewed after architecture changes, vulnerabilities or incidents (FDA 2026 premarket guidance, Section V.A.1; see Section 9.2).

#### 5.4.4 Illustrative impact and response-priority guidance

**Impact or severity** concerns consequences; **likelihood** concerns plausibility under assessed conditions. **Response priority** concerns urgency, considering both alongside exposure, exploitation and effective controls. These judgements and their uncertainty should remain distinguishable.

The following illustrative scale adapts FIPS 199 impact concepts. Hospital examples and response classes require local approval (see FIPS 199 and NIST SP 800-30 in Section 9.2).

| Impact | Illustrative consequence |
|:--|:--|
| Low | Limited adverse effect with a reliable alternative; for example, a brief non-urgent report delay without material effect on care. |
| Moderate | Serious disruption or harm, such as delayed necessary review requiring clinical mitigation or disclosure with substantial patient consequences. |
| High | Severe or catastrophic consequences, such as corrupted results or lost monitoring causing serious injury, or extensive sensitive-data disclosure with severe individual harm. |

Confidentiality, integrity, availability, clinical-safety and privacy consequences should remain visible individually. A low rating in one dimension should not obscure a severe consequence elsewhere. Likelihood should reflect actual routes and demonstrated safeguards; unknown exposure warrants investigation.

| Response priority | Illustrative trigger | Expected response |
|:--|:--|:--|
| P1 — Immediate | Active compromise, imminent threat to care, or uncontrolled exposure with credible severe consequences. | The duty lead should be alerted immediately; safe interim protection and incident response should be assessed, with urgent remediation or recovery decisions and frequent review. |
| P2 — Urgent | Serious exposure with temporary protection sustainable only for a limited period. | Near-term triage and treatment deadlines should be assigned, temporary controls verified, and deterioration or overdue work escalated. |
| P3 — Planned | Exposure bounded by demonstrated controls and manageable through scheduled work. | Treatment or justified monitoring should have an owner, deadline and reassessment triggers. |

Adoption should include maximum times for triage, interim protection, remediation and escalation under [Section 8.4](#84-vulnerability-patch-and-support-management). Priority should be reassessed as evidence changes. Severe clinical impact may warrant immediate action despite a modest technical score; planned work still requires follow-up. Acceptance decisions and statutory notification clocks remain governed by Sections 7.2 and 8.5 respectively.

### 5.5 Privacy assessment and patient rights

#### 5.5.1 Establish purposes and applicable duties

The privacy lead should coordinate an impact assessment before new workflows, external services or material changes. It should address affected people, information and sources, purposes, recipients, locations, legal basis, retention, safeguards and opportunities to use less identifiable information. Remaining risks should receive approval, with notices, permissions and provider agreements updated before deployment.

Statutory assessments, including those under GDPR Article 35 and PIPL Article 55, should be identified separately from the general assessment recommended here.

| Regime and applicability | Handling requirements |
|:--|:--|
| Hong Kong PDPO | DPP1 requires lawful, fair collection for a necessary purpose, adequate but non-excessive data and required collection information. DPP3 requires prescribed consent for a new purpose unless an exemption applies. Original and proposed purposes, consent or exemption and withdrawal arrangements should be documented. DPP2 limits retention; DPP4 addresses security, including contractual or other processor safeguards; DPP5–6 address openness, access and correction. |
| EU GDPR, where Article 3 applies | Applicability concerns establishment or relevant offering or monitoring activities involving people in the EU, not citizenship alone. Processing should have an Article 6 basis and Article 9 condition for health data, with minimisation, storage limitation, transparency, rights and processor safeguards. |
| Mainland PIPL, where Article 3 applies | Applicability concerns mainland processing or relevant overseas activities involving individuals in mainland China. An Article 13 basis should be identified. Medical-health information is sensitive under Article 28, requiring specific purpose, necessity and strict protection. Separate consent requirements and applicable non-consent bases should be addressed. |

The PCPD practical guide, GDPR and PIPL provisions are listed in Section 9.2.

#### 5.5.2 Handle access and correction requests

An accessible, owned request process should verify identity and representative authority, track receipt and deadlines, locate information, protect other people's data and document responses.

PDPO access and correction requests are subject to the 40-calendar-day provisions, including statutory refusal and inability-to-comply procedures. A formal correction request follows provision of a copy through an access request. The assessment of inaccuracy, response and notification to previous recipients should follow the statutory conditions described in the PCPD guidance (Section 9.2).

Clinical corrections should reach the responsible professional while preserving deadlines, source versions and amendment history. GDPR generally allows one month for rights responses, with permitted extensions and notice requirements; relevant PIPL procedures should also be applied. Each request should follow its applicable rule.

#### 5.5.3 Assess cross-border processing and onward access

The assessment should map hosting, backups, support, subprocessors and onward transfers, including AI providers. Each party's role, countries, purposes, access, retention, deletion, incident cooperation and audit evidence should be established; changes should require approval.

Hong Kong PDPO section 33 is uncommenced; existing DPP obligations continue to apply. PCPD model contractual clauses may structure cross-border safeguards. GDPR transfers require the applicable Chapter V mechanism and necessary supplementary measures. PIPL Articles 38–40 should be assessed with current CAC rules, including exemptions, assessment, contract or certification routes, notices and separate consent. A transfer-mechanism exemption does not remove other applicable privacy duties. The relevant sources and verification dates are in Section 9.2.

#### 5.5.4 De-identification and re-identification controls

**De-identification** reduces association with a person. **Pseudonymisation** substitutes codes while additional information can restore identity. **Anonymisation** meets the applicable test for individuals no longer being identifiable; removing a name alone is insufficient.

Hospital-reversible coding should remain protected as personal data. The privacy lead should assess practicable ascertainment under the PDPO, identifiability and additional information under GDPR Article 4(5) and Recital 26, and the distinctions in PIPL Articles 4 and 73 before describing an export as anonymous (see Section 9.2).

Re-identification keys should be separately protected through restricted access, encryption, logging and approved retention and recovery. Exports intended to prevent identification should exclude those keys and contain only necessary information. Re-identification should have an authorised purpose and traceable outcome.

Assessment should consider indirect identifiers, unusual details, available linking information, recipients and the sharing environment. Changes should trigger reassessment. Device metadata and free text require the release checks in [Section 6.5.5](#655-controlled-gateway-for-external-ai-services), also applicable to other disclosures requiring de-identification.

### 5.6 Procurement and pre-deployment security assessment

Procurement, biomedical engineering, security and the workflow owner should assess the device or service in its intended environment before purchase or connection. Evidence should match the supplied model and software version and include a current **SBOM**, identifying software components, and an **MDS2** (Manufacturer Disclosure Statement for Medical Device Security) or equivalent capability disclosure.

Supplier documentation should cover configuration, interfaces, authentication, logging, backup, updates, remote support, limitations and supported lifetime. Missing evidence should inform the risk decision. These disclosures support assessment; acceptance depends on local controls, residual risks and Section 7 evidence (FDA's MDS2 recognition entry and IMDRF N73, Section 9.2).

Supplier terms should establish contacts, vulnerability disclosure, incident cooperation, patch and support times, end-of-support notice and secure return. The inventory should associate each asset with location, owner, network zone, deployed firmware and software, SBOM revision and dependencies.

**Middleware**, such as gateways or integration engines, receives, routes or transforms information. A **PACS** (picture archiving and communication system) manages images; a **VNA** (vendor-neutral archive) retains clinical objects across supported systems. The route assessment should include these intermediaries and vendor concentrators, their queues, storage, transformations, boundaries and Section 4.1 owners. Actual protocols and security capabilities should be established at each hop; legacy links follow Section 6.5.1.

Permanent and temporary equipment, including loaners, demonstrations, repair swaps and research units, should be registered and approved before clinical network connection. Restricted staging should assess configuration, firmware, retained data, support and permitted routes. Changed returning equipment should be reassessed. Urgent loaners may follow an expedited approved path with minimum safe checks, restricted access and prompt owned follow-up. Passive discovery should be reconciled with the inventory under Section 6.1.6.

Supplier disclosure should cover all Wi-Fi, Bluetooth, telemetry and cellular interfaces, including embedded 4G and 5G modems, outbound diagnostics and remote support. Enabled routes, destinations, transmitted data, credentials, provider responsibilities and hospital monitoring or control should be established. Clinical and biomedical-engineering assessment should address availability and radio interference. Changed interfaces or destinations, including routes outside the hospital firewall, should be reviewed before use.

## 6. Safeguards for System Design and Operation

Safeguards should address the handling requirements and risks in Section 5 through technical measures and operating procedures, with verification under Section 7. Annex A.5 illustrates authorisation across successive operations.

### 6.1 Common safeguards

Common safeguards apply to all five activities. Each workflow should define its operations, information units, checks and evidence, preserving authorised work while keeping unresolved authority, integrity and completion problems visible.

#### 6.1.1 Authorisation and downstream use

Each operation should satisfy the current permission rule, assignment, purpose and conditions in [Section 4.3](#43-permissions-and-approval-boundaries). Permission for one activity does not authorise a later activity or new purpose.

Input eligibility should reflect source and handling history. An unresolved earlier authorisation failure should prevent ordinary downstream use. Specifically approved quarantine, investigation, correction or exceptional handling may proceed within the scope and review arrangements in Section 4.3, with the decision documented under Section 4.1.

#### 6.1.2 Integrity, timestamps and traceability

**Integrity and digital fingerprints**

Original information, copies, amendments and derived outputs should retain their identities and relationships. Processing records should link affected input and output versions, including operations that leave input unchanged.

Integrity mechanisms should reflect the information, threats and system capabilities. Structured records may use controlled transactions, protected amendment history, access controls and tamper-evident audit records, with detection of incomplete saves, incorrect associations and unauthorised changes. Cryptographic fingerprints may protect discrete recordings, imaging objects, reports, software packages, archives or log chains. The selected scope and evidence should be justified; universal hashing of HIS database rows is not required.

All verification should remain bound to the exact version assessed. Within the fingerprint scope, the object, covered content and metadata, algorithm, protected reference and verification points should be defined. Comparison should use the same algorithm and content definition, with before-and-after values linked for changes and earlier references retained.

Changes to covered content or metadata should produce a new version, fingerprint and pending verification status. Successful verification should be assigned only after the changed version passes its checks. Earlier results remain historical evidence for unchanged earlier versions. Unexplained differences should trigger investigation and restrictions under Section 6.1.3.

A matching fingerprint supports preservation of covered content, independently of permission. References and supporting records should be protected against alteration alongside the data (Section 6.1.4), including during transfer, storage and recovery.

An object catalogue, archive manifest or equivalent inventory should provide retrievable reference coverage for the selected scope. Risk-based checks should identify missing references, incorrect associations and mismatches (Section 8.1). A newly calculated fingerprint cannot establish earlier integrity. Replacement of an untrustworthy baseline therefore requires evidence assessment, authorised acceptance and visible residual uncertainty; ordinary amendments instead preserve their earlier versions and history. Section 7.2 addresses verification of the selected mechanisms.

**Audit logging**

Every in-scope handling operation should have attributable evidence, including success, rejection, failure and incomplete outcomes. Boundaries for continuous or grouped operations should preserve the affected information, period and outcome. Changes to permissions, clocks, logging and other traceability controls should also be recorded, with a defined method for manual handling.

Audit records should identify the event, originating system, user or service where known, affected information and version, operation, permission reference, relevant times and outcome, including known failure reasons. Correlation identifiers should connect events across systems. Records should support reconstruction without unnecessary patient-content duplication or authentication secrets.

Logging should operate independently of anticipated review of individual entries. Review and escalation responsibilities should be defined, with readable, retrievable records retained under the approved schedule. Logging failure and capacity problems should be detected and reported, preserving gaps for recovery assessment. Missing entries do not establish that no action occurred.

**Timestamps**

Acquisition, processing, amendment, sending, receipt, durable saving and presentation or access times should be distinguishable where applicable. Original event time should remain separate from recording or discovery time; later receipt should not make old information appear newly acquired.

Systems should use an agreed time reference and resolution, with UTC or an explicit offset, defined synchronisation and acceptable clock differences. Adjustments and synchronisation failures should preserve their effects on event ordering. Unknown or estimated times should identify their uncertainty and basis. Time-setting functions should be protected.

#### 6.1.3 Completion, usability and interruption handling

**Completion and usability**

Acceptance should concern a defined information unit and intended use. Required transfer, saving and verification stages should succeed before release. Durable saving means retention after power loss; receipt acknowledgement alone does not establish it.

Pending, completed, failed and uncertain states should remain distinguishable and linked to the correct version and evidence. Partial completion or system restart should not make uncertain content usable. These runtime checks are separate from system validation.

The released version should be the one successfully checked, protected against intervening modification or checked again. Controlled updates should enter a pending state; unexplained changes should suspend affected verification and trigger investigation. Known changes should prevent reuse of earlier checks for changed content immediately, while retaining valid historical evidence. Content, identity, status and integrity evidence should remain consistently associated through interruption and recovery.

Unresolved integrity problems and missing updates should be apparent wherever affected information is used. The age and status of the last measurement should remain visible. Expected update intervals and gap responses should be defined; absence of a new reading should not imply an unchanged condition.

Affected downstream use should remain restricted until checks or authorised resolution are complete. Essential-care continuation should follow Section 4's authority and visible limitations. Operational readiness and backup completion should remain distinct, with any dependency defined.

**Problems identified after acceptance**

A discovered problem should produce a visible restriction on the affected version and a protected finding linked to source and version identifiers, available fingerprint evidence, covered content, reason, discovery time and responsible role. The identification and finding should survive removal of the local working copy under the applicable traceability schedule.

Re-arrival recognition should use stable patient, order, accession, study or document identifiers as appropriate, their issuing namespaces, and record identity, version and status. New message IDs or timestamps may indicate a new transfer of unchanged clinical content. Fingerprints may support exact binary-file recognition.

A re-arriving affected version should retain its restriction, with recurrence reported and source and matching evidence preserved. Retries should not overwrite corrections or clear retraction, quarantine or entered-in-error status. Ambiguous identity should remain uncertain and restricted pending review.

Resolution should preserve the original finding and evidence. Downstream effects and known handovers should be assessed under Section 7.3.2.

**Interruption detection and recovery**

Systems should retain evidence to detect incomplete operations and reconcile them with saved content, transfer records and history. The last reliable state, detection time, gaps and supported causes should remain identifiable. Recovery should verify affected information before ordinary use and prevent unintended duplication on retries. Independent records may supplement unavailable system evidence; unresolved outcomes should remain visible.

#### 6.1.4 Protection of systems and supporting records

System access, connections and privileges should follow approved duties. Controlled configurations, protected inputs and verified changes should be supported by the update arrangements in Section 8.4.

Audit records, references, permission histories, time settings and recovery decisions should be protected against unauthorised access, alteration and deletion. Ordinary data-handling permission should not confer control over supporting evidence. Separation should prevent a single compromised function from silently altering both.

Control changes should preserve earlier evidence and attributable annotations. Detection, notification and recovery arrangements should address unavailable or compromised records, with retention and backup under Section 6.4 and evidence linked to the relevant risk.

#### 6.1.5 Record identity, relationships and history

Stable identifiers should cover patients, encounters, examinations, clinical records and versions, permissions, verification and findings. Their uniqueness scope should be defined and preserved through exchange, migration and recovery. Names, beds, filenames and timestamps may aid interpretation but should not be the sole identifiers.

Patient and examination links should be checked through Section 6.2.2, including uniqueness, repeated associations and consistency across records. Ambiguity or conflict should be held for resolution.

External identifiers should retain their issuing system or namespace. Controlled mappings should preserve the evidence establishing the association and the previous associations affected by corrections or merges. Uncertain matches should be resolved before ordinary use.

Originals, amendments and outputs should retain source-version links and attributable history. Each retained version should remain complete, interpretable and retrievable for its retention period. Approval for use should be distinct from version order. Findings affecting multiple versions or workflow elements should identify each relationship and its basis.

History should preserve earlier evidence through linked corrections, including actions that leave content unchanged. Content, identity, history and verification should remain consistent across stores. Missing versions and partial saves should remain unresolved under [Section 6.1.3](#613-completion-usability-and-interruption-handling). Annex A.11 illustrates these relationships.

#### 6.1.6 Network, endpoint and maintenance security

Controls should follow the threat model and remain compatible with clinical operation and manufacturer instructions. Exceptions should have justified compensating measures, accountable ownership and expiry. Device updates and endpoint agents require the modification assessment in [Section 8.4](#84-vulnerability-patch-and-support-management).

| Area | Expected hospital arrangement |
|:--|:--|
| Network zones | Devices, HIS services, administration, guest access and external services should be separated according to risk. Only necessary communication should be permitted; AI exchange should use Section 6.5.5's gateway. Restrictions and required clinical flows should be verified. |
| Device onboarding | Clinically compatible **network access control (NAC)** limits connection according to identity and policy; managed port or network rules may serve the same approved purpose. Unknown devices should enter an assessment route. Isolation of active devices requires clinical coordination. Passive discovery should support inventory reconciliation; active testing follows Section 7.2.4. |
| Wireless and cellular routes | Routes, identities, credentials and data flows should be approved and protected. Clinical wireless services should be separated from guest and unnecessary corporate traffic. Unapproved interfaces should be disabled or blocked where safe, with unresolved limitations addressed. Approved cellular routes require equivalent authentication, access restriction, monitoring and hospital authority to limit or terminate access outside the hospital firewall. Vendor controls apply across transports. |
| Credentials | Defaults should be replaced or disabled before connection. Individual and managed service identities should have controlled secret issuance, storage, recovery and replacement after suspected compromise, with obsolete access revoked. Forced shared accounts require documented limitations and attributable surrounding controls. |
| Strong authentication | Privileged, remote and other high-risk access should use multi-factor authentication, with separate routine and administrative accounts. Device limitations require clinically workable alternatives, including Section 4.3's emergency route. |
| Malware protection | Endpoint protection, application restrictions and installation controls should be manufacturer-compatible. Email and administrative workstations should be protected as entry routes. Unsafe endpoint-agent deployment should be replaced by approved network and monitoring safeguards. |
| Vendor remote access | Sessions should have an approved maintenance purpose, named identity, least privilege, multi-factor authentication, controlled gateway and expiry. Access and significant actions should be logged, with appropriate monitoring, closure after work and incident termination capability. |
| Removable media | Approved media and routes should have malware screening, restrictions on automatic execution and unauthorised writes, and protection of identifiable data in transit. Suspect media should be quarantined for security review. |
| Physical devices and ports | Portable equipment should have custody and secure storage. Equipment, service panels and ports should have restricted access; unused ports should be disabled or protected where clinically compatible. Tampering, unexplained connections and missing equipment should be reported promptly. Maintenance approval should preserve emergency care access. |

The HHS healthcare cybersecurity goals and NIST SP 800-53 controls support these arrangements (Section 9.2). Acceptance should address manufacturer constraints and care dependencies.

### 6.2 Data acquisition

Acquisition should preserve source, identity, context and status through the common safeguards in Section 6.1.

#### 6.2.1 Acquisition scope and source

Capture should begin and end within approved task and source boundaries, with permission and input eligibility established under [Section 6.1.1](#611-authorisation-and-downstream-use).

Captured information should retain its source device, person or record. Scanning and transcription should remain identifiable as representations linked to their source. Later electronic receipt follows Section 6.5 and should not appear as a new original measurement.

#### 6.2.2 Patient and context association

Acceptance should confirm the correct patient or monitored subject, examination or session and source, together with measurement time, units and interpretive context. Changes of subject, session or source should trigger rechecking; unresolved associations follow Section 6.1.3.

Available software or firmware versions should be recorded directly or through controlled historical configuration links. These links should preserve the acquisition-time configuration after updates. Missing version or source information should remain explicit.

Original measurement time should remain distinct from scanning, transcription or entry time under Section 6.1.2.

#### 6.2.3 Automated capture and manual entry

Validated automated capture should be preferred where it reliably reduces avoidable transcription. Its intended behaviour, preservation of values, units, identity and context, and detection of incomplete or failed capture should be demonstrated. Transfers within automation also require exchange safeguards.

Manual entry should identify operator and source and use defined fields, formats and consistency checks appropriate to the consequences of error, including independent checks for critical entries where required. Unusual values should receive review rather than silent alteration or deletion.

Scanning and transcription should be checked for completeness, legibility and fidelity, preserving source linkage. Corrections should follow assigned authority and retain amendment history.

**Printed outputs.** Printouts should be collected promptly, identified at each patient and session handover, and held in controlled storage. Printer and scanner access, page accounting and document separation should prevent loss or mixing. Original retention and holds should be checked after a readable, complete and correctly associated HIS entry; scanning alone does not authorise destruction. Disposable copies, failed prints and scanner temporary files should follow [Section 6.4.3](#643-retention-periods-and-controlled-disposal), supported by NIST media and output-device controls.

#### 6.2.4 Incomplete, invalid or interrupted acquisition

Expected extent, timing and completion criteria should support detection of missing measurements, incomplete capture and source errors. Quality and error indicators should remain with the information. Failed capture should be distinguished from a completed capture containing an unusual or uncertain result.

Gaps should remain visible downstream; previous readings should not silently substitute for missing or current measurements. Escalation, restricted use and recovery follow Section 6.1.3. Repeated or resumed capture should identify the new recording or segment, link it to the earlier attempt and undergo the required acquisition checks.

### 6.3 Data processing

Processing should preserve necessary meaning and context while making transformations and relationships between inputs, amendments and outputs explicit.

#### 6.3.1 Processing scope and eligible inputs

Processing should have authority for its operation and purpose and eligible inputs under [Section 6.1.1](#611-authorisation-and-downstream-use). Input assessment should cover exact versions, source, patient or session association, completeness, format and integrity.

Missing, inconsistent or ineligible inputs should enter the review process. Approved use of uncertain inputs should remain within its authorised scope and preserve the limitations in the output.

#### 6.3.2 Controlled processing methods and versions

Processing methods should have approved behaviour, transformation rules, assumptions, output requirements and failure handling. Automated methods should be validated before reliance; changes require Section 8's control and relevant verification.

Each result should retain its software, firmware or model version, configuration and parameters, directly or through historical links that survive updates. Unavailable configuration evidence should remain explicit and its effect on use assessed.

Changes to units, precision, structure or retained content should follow verified mappings. Selection, reduction and omission should be identifiable so that outputs accurately represent their relationship to the complete source.

#### 6.3.3 Original information, amendments and derived outputs

Originals, amendments and derived outputs should remain distinguishable, with exact source-version and processing links. New results should not silently overwrite earlier results or appear as original observations.

Authorised correction should preserve the earlier version and amendment history and identify the current version. Reprocessing should produce a distinct result with method and input links and an explicit supersession relationship.

A conversion changing content or representation creates a new version even if meaning is preserved. Its change record should explain the source relationship and any expected fingerprint difference (see [Section 6.1.2](#612-integrity-timestamps-and-traceability)). The output requires its own checks and retains unresolved input restrictions under Section 6.1.3.

#### 6.3.4 Output checks and unsuccessful processing

Output acceptance should address completion, necessary content, format, units, patient or session association, input links and consistency with the transformation rules. Input and processing warnings should remain visible.

Failed, partial and uncertain outputs should remain distinct from accepted results; earlier outputs should not silently replace failed ones. Any authorised restricted use should preserve its limitations. Failure evidence should identify the operation, affected inputs and outputs and available diagnostics. Reprocessing should remain linked to the earlier attempt and follow [Section 6.1.3](#613-completion-usability-and-interruption-handling).

#### 6.3.5 AI-generated information returning to the HIS

Returned content should be labelled AI-generated and linked to submitted input, available service or model version, processing time and limitations. It should remain distinct from device measurements and clinical conclusions.

A qualified clinical reviewer should assess content before clinical adoption, with accepted, amended and rejected results traceable through the record workflow. Pending output should not replace a measurement or become a clinical instruction. The intended use requires the regulatory and clinical-governance approvals in [Section 6.5.5](#655-controlled-gateway-for-external-ai-services). PCPD AI guidance supports human oversight and output checking (Section 9.2).

### 6.4 Data storage

Approved storage should preserve readability, retrieval and traceability throughout retention, migration and restoration. Ownership, access and recovery responsibilities should be established.

All in-scope digital storage, including local systems, removable media, backups and clouds, should use verified encryption and controlled key management. Key use, administration, protection, replacement, recovery and retirement should preserve authorised decryption for the required retention period while preventing unauthorised access.

Storage permission should remain distinct from permission to view, alter or disclose. Access and sharing should follow approved duties, with transfers protected under Section 6.5.

#### 6.4.1 Reliable storage, separate copies and recovery

Storage and saving mechanisms should address power loss, media failure and loss of access, meeting the durable-saving criteria in Section 6.1.3.

Multiple recoverable copies should have approved locations and sufficient separation against shared physical events, account compromise and system failure. Backup frequency and recovery objectives should reflect tolerable data loss and service interruption. Clinical content, external files, configuration and evidence should recover together with valid references.

Earlier versions should remain recoverable where needed for alteration response. Synchronisation that propagates deletion or corruption cannot alone provide this protection. Retained and restored content should undergo the selected integrity checks in Section 6.1.2; audit history and recoverable copies serve distinct purposes.

Restoration should proceed in clinical-priority stages, accounting for identity services, interfaces and supporting evidence. Each stage should begin with a defined backup and recovery point and restricted use while content, associations, history and integrity are checked. Independently verified services may resume while unrelated findings remain open.

Before ordinary use of the affected scope, restoration should reconcile current permissions, flags, corrections and disposal decisions and identify superseded versions. Historical integrity alone does not establish current acceptability. Later decisions should remain recoverable independently of the state rolled back.

Existing identity histories, incident and disposal registers, retraction records, protected logs and backups may provide this evidence. Their recovery points and common failure risks should be assessed together, with separation sufficient to protect both content and later restrictions. Targeted reconciliation should retain missing or conflicting identities as findings rather than substitute similarly named records.

Incomplete evidence should produce visible uncertainty and restricted use. Where delay threatens essential care, designated clinical and recovery authorities may approve time-bounded restricted use with compensating checks and an assigned reconciliation owner. This state should remain distinct from fully reconciled operation.

Restoration of unchanged content should preserve its version and historical evidence while documenting the recovery and current acceptance decision. Recovery changes require the version controls in Sections 6.1.2 and 6.3.3. Periodic exercises should demonstrate restoration and current restrictions, preserving findings and the configuration and key access needed for continued recovery. Annex A.10 illustrates a later flag surviving rollback.

#### 6.4.2 Cloud storage and provider oversight

Before use, the hospital owner should assess provider assurance, service scope, storage and support locations and subcontractors under [Section 4.4](#44-automated-services-and-external-connections). **Shared responsibility** identifies which infrastructure the provider protects and which account, configuration, sharing and recovery controls the hospital operates. These arrangements should be verified against the selected service and prevent unintended public access.

Cloud content requires encryption, recoverable keys and tested restoration under Section 6.4. Transfers and provider transformations follow Sections 6.5 and 6.3; support and cross-border access follow Section 5.5.3.

Agreements should address incidents, change notification and exit. Export of usable records and supporting evidence should be tested before acceptance and after material changes. Provider backups and delayed deletion should have approved handling and follow-up under Section 6.4.3; changed locations or access should be approved before use.

#### 6.4.3 Retention periods and controlled disposal

An approved schedule should define record categories, retention purpose, starting event, justified duration and disposal or review conditions. It should reconcile clinical, legal and evidential needs with PDPO DPP2's limit on retention beyond necessity for the purpose or directly related purposes. Coverage includes clinical records, identifiers in logs, exports and AI-provider copies.

The following planning benchmarks require local necessity assessment; they are not universal statutory periods.

| Record category | Proposed retention benchmark | Starting point and conditions |
|:--|:--|:--|
| Routine adult clinical records | 7 years | From the last consultation with the retaining provider, subject to longer requirements or justified continuing need. |
| Essential source, amendment, processing and configuration history and integrity references | At least as long as supported records | Evidence should remain available while any retained record depends on it. |
| General access and security logs | 12 months | From creation, with longer preservation for investigations or record traceability; essential history follows the preceding row. |
| Backup copies | Recoverability throughout underlying retention | Individual generations may rotate, provided required records and essential history remain recoverable. |

Medical Protection's Hong Kong advice and the FBI log baseline support these benchmarks; NIST AU-11 specifies an organisation-defined period (Section 9.2). Separate schedules should address minors, patients lacking capacity, deceased patients and other specialised categories, including claims and continuing care needs.

Investigations, legal holds and continuing purposes should suspend routine disposal and receive review when conditions change. Unnecessary data should not be retained solely to reach a benchmark anniversary. Continued retention after scheduled review should have documented necessity and another review date. Archives and pseudonymised data remain subject to these requirements.

**Redundant-copy removal** is appropriate when required information and evidence remain complete, retrievable and recoverable elsewhere and no hold requires that copy. **Final disposal** requires the absence of a continuing purpose, duty, hold or dependency.

**Local device storage.** Authoritative source data should be distinguished from redundant caches and buffers. Manufacturer-supported retention should use the shortest justified local period consistent with downtime, retry, recovery and holds. Purging requires durable acceptance and preservation of all necessary content in the HIS, PACS or archive, including retrieval and recoverability. A summary report cannot establish preservation of required raw waveforms, images, acquisition or calibration context and evidence.

DICOM Storage Commitment may provide per-instance safekeeping evidence, whose actual scope should be checked against clinical needs (Section 9.2). Purge outcomes and failures should be traceable. Where safe automatic purging is unavailable, controlled manual removal or a reviewed exception should provide access protection and accountable follow-up.

Disposal should have approved records, versions and locations, including primary, backup and provider-held copies. Delayed backup expiry should have restricted access and an owned deadline; restoration should reapply disposal decisions before ordinary use. Verification should account for continuing record locations, outstanding copies and limitations. Hardware release also requires [Section 8.3.5](#835-devices-and-media-leaving-hospital-control).

### 6.5 Data exchange

Each exchange should identify approved content, version and recipient, with responsibilities for protection, receipt, saving and verification. Permission and completion follow [Sections 6.1.1–6.1.3](#611-authorisation-and-downstream-use).

#### 6.5.1 Authorised endpoints and protected connections

Exchange should use approved interfaces, ports, protocols and destinations. Endpoint identity, address restrictions and authority to send or receive should be verified.

Authenticated encryption should protect the exchange against disclosure and undetected alteration, including acknowledgements and returned verification evidence. Credentials and keys should be protected and failed checks should cause rejection. TLS 1.3 is one suitable transport example where supported (RFC 8446, Section 9.2); saved-copy verification remains separate.

Protection should be assessed at every device, concentrator, integration-engine and archive hop. Plain **MLLP** (Minimal Lower Layer Protocol), which frames HL7 v2 messages, supplies no native encryption or authentication. DICOM provides secure transport profiles, whose deployment should be confirmed.

Unsupported endpoints may require manufacturer-compatible TLS termination, tunnels or proxies. Their protection boundaries should be explicit; residual plaintext segments require restricted placement, allowed-peer rules and monitoring. Residual exposure should have approval, ownership, expiry and remediation. A protected hop alone does not establish end-to-end protection (see the protocol sources in Section 9.2).

#### 6.5.2 Interruption and resumption

Failed security checks or unacceptable continuation should stop the exchange, preserving its last confirmed stage and restricted partial or uncertain content.

Resumption should resolve the security condition, reauthenticate endpoints and recheck permission and channel protection. Attempts should remain linked to the original transfer and version, preventing mixed or duplicate delivery. Acceptance still requires saved-copy checks (see [Section 6.1.3](#613-completion-usability-and-interruption-handling)).

#### 6.5.3 Saved-copy integrity

The receiving workflow should demonstrate that the complete saved copy preserves the intended version, content and metadata. Defined evidence and acceptance conditions should cover retained information as well as the protected transfer.

Where selected, fingerprints should compare the saved copy with a protected source reference under [Section 6.1.2](#612-integrity-timestamps-and-traceability). A fingerprint first calculated at receipt provides a future baseline; preservation from the source requires source evidence. Annex A.8 illustrates this distinction.

Unsupported checks require an approved alternative with explicit confirmed and unconfirmed properties. Conversions follow Section 6.3, including source links and output verification.

#### 6.5.4 Exchange status and unresolved outcomes

Sending, receipt, durable saving, integrity verification and acceptance should remain distinguishable and linked to version evidence. Acknowledgement supports only the stage demonstrated; acceptance also requires permission, context and completion checks.

Mismatches, missing evidence and re-arriving flagged versions should retain restrictions until authorised resolution. Stable clinical identifiers, record identity, version and status support retry recognition; a new transfer ID cannot clear a restriction (see [Section 6.1.3](#613-completion-usability-and-interruption-handling)). Transfer and resolution evidence should follow the retention schedule.

#### 6.5.5 Controlled gateway for external AI services

Connection should follow the intended-function and hospital-use assessment in [Section 2.3](#23-regulatory-applicability-and-comparison), with applicable device classification, supplier authorisation or conformity evidence and local approval. Clinical use also requires the hospital's separate clinical-performance and AI-governance acceptance. Changed functions, versions or intended uses should be reassessed before continued reliance.

Approved exports should pass through a hospital-controlled gateway with purpose-specific selection, destination restrictions and release logging. User-initiated exports should present a readable preview of exact content, attachments, relevant metadata, destination and purpose. Confirmation should bind to that content; changes require renewed checking. Automated workflows should have validated templates, readable review representations and retained content or protected references sufficient to reconstruct each release.

Minimisation and masking should be followed by checks for residual identifiers and loss of necessary meaning. **Embedded identifiers** should be assessed across headers, private or vendor fields, filenames, free text, attachments and rendered images or reports. Examples include DICOM attributes and burned-in annotations and patient or session fields in the deployed EEG format.

Removal or replacement should use validated format-aware methods. Visual hiding may leave recoverable data. DICOM PS3.15 Annex E options should be selected appropriately and the resulting object checked; profile compliance alone does not establish anonymity. Clinical meaning and internal source links should remain intact, with re-identification mappings protected under [Section 5.5.4](#554-de-identification-and-re-identification-controls). Failed metadata checks should block release.

Provider assessment should establish retention of prompts, attachments, outputs and logs; locations; staff and subprocessor access; and any secondary-use restrictions. Enforceable contractual and configuration terms should bind the provider to exclude hospital data from model training, prohibit retention of prompts, attachments, outputs and logs unless explicitly approved with a defined retention duration and verified deletion, and establish incident and change notification. Assessment should address the actual service tier and settings. Privacy and cross-border controls follow Section 5.5; returned-output provenance follows Section 6.3.5. PCPD's AI framework and employee guidance are listed in Section 9.2.

### 6.6 Data exposure

Exposure includes intended presentation and indirect observation. Authority to access a system does not establish authority for every resulting audience.

#### 6.6.1 Audience, purpose and information presented

Audience, purpose and conditions should be defined, with content and duration limited to task needs while preserving safe interpretation. Permissions in Sections 4.3 and 5.3 apply to recipients as well as operators.

#### 6.6.2 Indirect observation and the surrounding environment

Placement should protect screens from public view and CCTV capture and limit unintended audibility. Layout or camera changes should trigger reassessment. Unavoidable camera capture and access to feeds or recordings should be referred to facility-security and privacy owners, with agreed mitigation linked to the workflow.

#### 6.6.3 Capture, redistribution and external services

Screen sharing, screenshots, recording, printing and redistribution require appropriate authority and subsequent storage and exchange controls. Permission to view alone is insufficient.

External-service submission requires approved destination, purpose, content and handling conditions under Section 6.5. Unapproved submission remains unauthorised exchange even where the user may view the source. Additional audiences should be assessed as potential unauthorised exposure.

De-identification should address indirect and residual identifiers under [Section 5.5.4](#554-de-identification-and-re-identification-controls), including Section 6.5.5's metadata checks.

#### 6.6.4 Ending exposure and recording incidents

Presentation should end when unnecessary and unattended sessions should lock under the approved workflow. Unintended exposure should be stopped or restricted, with affected information, possible recipients, circumstances and uncertainty preserved for Section 8.5's response and notification assessment.

Audit evidence should distinguish availability, confirmed observation and uncertain exposure, including routes outside system logs. Logging should complement physical and technical prevention. Annex A.9 illustrates indirect observation and AI submission.

## 7. Verification and Acceptance

Verification should demonstrate that safeguards meet defined workflow requirements. Established quality or information-security procedures should govern assessment, corrective action and approval, with any missing responsibilities or procedures established before use.

### 7.1 Suitability requirements and acceptance criteria

The verification plan should identify intended use, boundary, workflows and exact configurations. Requirements and risks should link to safeguards, observable acceptance criteria and evidence, with tolerances, timing limits and completion conditions established in advance.

Coverage should address unauthorised actions, inappropriate blocking or delay, and incorrect authorised handling under normal operation, failure, interruption and recovery. Sampling and exclusions should have a reasoned basis. Synthetic information and representative environments should protect patient data and live services.

Assessment records should identify methods, inputs, environment and assessors, including deployment differences and additional checks needed locally. Plan changes should preserve earlier criteria and results under Section 4.1's documentation arrangements.

### 7.2 Verification and acceptance

Results should compare expected and actual behaviour for the identified configuration and inputs, with supporting evidence. Failures, incomplete checks and coverage gaps should enter Section 7.3's findings process.

The designated acceptance authority should assess evidence, open findings and residual risk before authorising a defined system or change. Restricted use should have accountable ownership, limits and a review point, with failed or incomplete checks still visible.

#### 7.2.1 Common safeguards

| Safeguard | Evidence to establish |
|:--|:--|
| Permissions | Rules and template revisions govern users or services, information, operations and conditions. Checks cover clinical coverage and alternative duty evidence, missing or expired authority, withdrawal, separate amendment and release authority, restricted compartments, monitoring and emergency limits. |
| Integrity and version binding | Selected mechanisms detect incomplete saves, incorrect associations and unexplained changes. Verification binds to the released version and content; fingerprint scope additionally includes algorithm, reference and coverage checks. Changed versions receive their own checks. |
| Supporting evidence | Ordinary data-handling privileges cannot alter protected references, histories or recovery decisions; evidence remains retrievable and interpretable. |
| Audit and time | Successes, rejections, failures and incomplete operations produce attributable evidence across systems and handovers. Original times remain distinct from receipt and discovery; clock and logging failures remain visible. |
| Completion and use restrictions | Pending, failed, uncertain and accepted states have appropriate receipt, saving and verification evidence. Re-arrival preserves affected-version restrictions. |
| Review arrangements | Reviewers can retrieve evidence, identify gaps and arrange follow-up; significant events receive prompt attention. |

Annex A.6 illustrates traceability verification.

#### 7.2.2 Activity-specific safeguards

| Activity | Evidence to establish |
|:--|:--|
| Acquisition | Capture, scanning and entry preserve content, patient and examination association, source, units, timing and quality indicators. Gaps and discrepancies reach review. |
| Processing | Approved methods use eligible versions and preserve meaning, source distinctions, configuration and history. Failed or repeated processing remains controlled. |
| Storage | Permissions, encryption and key recovery support authorised retrieval; restoration preserves content, evidence and current restrictions; retention and disposal respect schedules and holds. |
| Exchange | Endpoints, authority and transport are verified; saved-copy integrity is demonstrated to the method's stated extent; missing evidence, mismatches and interruption retain restrictions. |
| Exposure | Audience and purpose controls cover direct and indirect observation, unattended sessions, copying, printing, redistribution and external submission. Confirmed and possible exposure remain distinct. |

#### 7.2.3 Complete workflows and recovery

End-to-end assessment should follow patient association, identity, version, permissions, status and evidence across activities and handovers. It should include ambiguous identifiers, missing referenced versions and partial saves across stores.

Interruption and retry checks should include a new message ID carrying the same clinical version and an identical flagged-file re-import where fingerprints apply. Neither should clear restrictions or overwrite corrections.

Staged recovery should demonstrate that current permissions, flags, corrections and disposal decisions are available and applied before ordinary use of the affected scope, while independently verified services may resume. Urgent restricted-use routes should preserve visible uncertainty, limits, expiry and follow-up. Untested conditions and recovery gaps should remain findings.

#### 7.2.4 Cybersecurity and privacy acceptance evidence

Testing should reflect the threat model, supplier evidence and deployed configuration. Documentation, configuration and passive checks should precede active scanning or penetration testing under an authorised plan covering targets, methods, clinical dependencies, monitoring, stop conditions and recovery.

Representative non-production environments should be used where possible. Active testing of live devices requires clinical, technical and manufacturer coordination because scanning can disrupt operation. Coverage, findings, retests and residual-risk acceptance should be documented.

| Test area | Acceptance evidence |
|:--|:--|
| Access and network controls | Unapproved routes and expired sessions are denied while clinical flows remain available. Authentication, credential management and attribution operate correctly. Emergency access records reasons, alerts, expiry and review. |
| Device and intermediary boundaries | Temporary and returned devices follow onboarding; discovery discrepancies reach owners. Disclosed wireless and cellular routes, destinations, termination, safe restrictions, legacy plaintext segments, gateway ownership, queues and retries are verified. |
| Detection and response | Safe simulations generate alerts and duty-team escalation; exercises demonstrate containment, evidence preservation, notification clocks and clinical recovery. |
| Vulnerabilities and updates | Inventory and SBOM evidence identify affected versions. Compatibility and regulatory assessment support updates or agents; testing covers interfaces, patient association, integrity, availability and rollback. Unpatched exposure has verified compensating controls and review. |
| Privacy and AI | Requests follow the applicable rights process. Intended-use assessment, supplier evidence and clinical approval cover AI deployment. Signed provider contract and no-training terms (including approved retention duration and deletion arrangements, where any retention is permitted) are verified. Previews match releases; destinations and provider settings match approval; outputs remain labelled and reviewed. |
| De-identification | Synthetic direct, indirect and embedded identifiers test headers, private fields, free text and rendered content. Checks establish approved release scope, separated keys, preserved meaning and blocking on failure. |
| Physical handling and staff readiness | Necessary ports remain usable while unauthorised device and media access is restricted. Staff demonstrate handover, source checks, reporting, AI and downtime procedures; gaps receive follow-up. |
| Continuity, local retention and retirement | Downtime reconciliation avoids silent duplication or loss; staged recovery meets objectives. Cache purging follows complete-source preservation, retrieval, recovery and hold checks, not summary receipt alone. Sanitisation evidence covers all identified data-bearing components. |

Acceptance should address unresolved conditions, restrictions and deadlines. Supplier declarations or scan results alone cannot establish complete-workflow suitability.

### 7.3 Corrective action

**Corrective action** addresses a demonstrated failure and its cause to prevent recurrence. Findings should follow the hospital's investigation and closure process; active attacks or suspected breaches require prompt Section 8.5 response.

#### 7.3.1 Recording findings

Findings should link observations and expected results to requirements, risks, checks, exact configuration and affected versions. Event and discovery times should remain distinct, as should observed failure, incomplete assessment and proposed cause.

Evidence should be preserved before log rotation or deletion, with source, scope, collector, collection time and method, and protected integrity references. Patient content should be limited to investigative need. Original findings and later attributable updates should remain recoverable independently of an older restored state (Section 6.4.1).

NIST SP 800-86, Section 3, and SP 800-61 Rev. 3 support evidence handling and incident analysis (Section 9.2).

#### 7.3.2 Assessing consequences and immediate controls

The potentially affected scope should be traced in three directions:

- **Backward:** source versions, operations and configurations producing the result.
- **Across shared conditions:** other records handled by the same potentially faulty mapping, software, device, account or procedure during the relevant period.
- **Forward:** subsequent copies, derived outputs, recorded uses and known handovers.

Search criteria, periods, evidence and missing links should support distinctions between confirmed effects, possible effects, supported exclusions and unresolved scope. Propagation should be assessed for the particular failure rather than assumed from linkage alone (Annex A.12).

Consequences for confidentiality, integrity, availability, privacy and necessary clinical work should inform proportionate restrictions, such as held deployment, flagged versions, limited interfaces or approved alternatives. Responsible roles should be notified and restrictions reviewed as evidence develops. Possible clinical harm should reach existing clinical incident and disclosure procedures, with traceable referral and ownership.

#### 7.3.3 Investigation and corrective action

Investigation should preserve relevant configuration and evidence, locate the earliest demonstrated divergence and assess plausible causes. Conclusions should remain evidence-based, with unresolved explanations retained. Controlled reproduction may use representative inputs, as illustrated in Annex A.13.

Correction should address both the faulty arrangement and confirmed affected information, preserving previous versions, associations and history. Actions should connect supported causes to expected outcomes and verification, through Section 8.2's change control while temporary safeguards remain effective.

#### 7.3.4 Reverification

Failed checks should be repeated against corrected configurations, including related conditions and effects on other safeguards. Reconciliation against the affected-record list should retain unresolved items and reasoned exclusions.

Each corrected version should have verified patient and encounter association, source, history and evidence. Retrieval, display, calculations and export should select the approved version, including through caches and queues. Historical access may remain available while erroneous versions are restricted; absence of a trustworthy replacement should be visible.

Restoration and renewed receipt should preserve findings and restrictions despite new message IDs, using Section 6.1.3's identity and targeted integrity mechanisms. Original failures should remain alongside retests, new failures should enter the register, and disputed evidence should receive required review.

#### 7.3.5 Closure and unresolved findings

The closure authority should review investigation, correction, affected-information handling and reverification against closure criteria. Outstanding work, limitations, continuing controls and formally transferred follow-up should retain accountable owners and review points.

Verified correction should remain distinct from residual-risk acceptance. Reopening conditions and dispositions should reach the acceptance authority. Finding closure and authorisation for use are separate decisions.

### 7.4 Preventive action

**Preventive action** addresses a potential failure before occurrence in the assessed workflow. It should link to a risk and owner under Section 5.4, approved change under Section 8.2 and effectiveness evidence under Section 7.2.

#### 7.4.1 Identifying potential failures

Failures elsewhere, supplier notices, staff observations, near misses, changes and trends should inform assessment against local conditions. Repeated retries, ambiguous matches, incomplete operations or delays may warrant attention despite eventual completion.

Observed operations and timing stages should be compared with workflow requirements and relevant baselines, preserving uncertainty. Early warnings should remain distinct from breached acceptance criteria; actual failures follow Section 7.3.

#### 7.4.2 Assessing priority and selecting preventive action

Assessment should distinguish confidentiality, integrity, availability and care consequences from likelihood and urgency under [Section 5.4.4](#544-illustrative-impact-and-response-priority-guidance). Local criteria, revisions, assumptions and evidence gaps should support the rating; unsupported ratings require reasoned authority review.

Measures or justified monitoring should account for disruption and newly introduced risks, with effectiveness criteria, approval and follow-up under Section 4.1. Urgent exposure should receive interim protection during preparation of longer-term changes.

#### 7.4.3 Implementing and verifying preventive measures

Expected effects and measurable criteria should precede implementation. Verification should cover anticipated failures, legitimate work, other safeguards and recovery, with evidence reviewed under Section 4.

Operational observation may establish effectiveness within approved scope, duration, measures and escalation triggers. Results, residual risks and outstanding evidence should update the risk record and Section 8.1 monitoring. Annex A.14 illustrates preventive and regression checks.

## 8. Lifecycle Management

Established hospital procedures should maintain protection through review, change, retention, transition, vulnerability management and incident response, supported by Sections 6–7.

### 8.1 Ongoing monitoring and management review

#### 8.1.1 Define the review arrangements

Review responsibilities, decision authority, evidence access, coverage, intervals and triggers should reflect workflow risk and include retained versions and supporting records.

Within Section 6.1.2's fingerprint scope, review should establish reference coverage and content-verification intervals, with justified sampling and missed checks visible. Structured records protected by other mechanisms should have appropriate transaction, history and audit checks. Significant events require prompt response.

#### 8.1.2 Examine information and handling performance

Review should address current requirements across the following areas.

| Area | Review focus |
|:--|:--|
| Integrity | Unexplained changes, incomplete transactions, history gaps, missed checks and flags; missing or mismatched references within fingerprint scope. |
| Availability | Retrieval, readability, delays and decryption capability, including archives. |
| Identity and relationships | Patient and encounter associations, source links, correction history and unresolved references. |
| Permissions | Assignments, effective changes, exceptions and continuing restrictions. |
| Handling performance | Failures, retries, delays, incomplete outcomes and unintended disclosure. |
| Recovery | Restoration of content and evidence with current permissions, flags, corrections and disposal decisions. |

Coverage, conclusions and limitations should be documented under Section 4.1. Actual and potential failures should enter Sections 7.3 and 7.4 respectively, with resolution followed through.

#### 8.1.3 Conduct management review

Management review should address recurring weaknesses, overdue actions, residual risks, effectiveness and resource needs. Decisions beyond delegated authority should be escalated, with required changes and follow-up governed by Section 8.2.

#### 8.1.4 Operational security detection

Continuous collection and risk-appropriate monitoring should cover identity services, boundaries, gateways, servers and supported devices. Detection should address suspicious authentication, vendor access, exports, malware, abnormal traffic and logging loss, with near-real-time alerts for high-priority indicators.

Passive monitoring should be used where active interrogation threatens device safety. Alert priorities, response times and out-of-hours escalation should reach an assigned duty role. Evidence should be protected, time-aligned and limited to necessary patient information.

Alert delivery and analyst response should be tested and false alarms tuned. Suspected attacks require immediate Section 8.5 response; periodic review should assess coverage and blind spots.

Discovered assets and routes should be reconciled with the inventory. Unknown devices or destinations require clinical coordination before disruptive containment. Supplier evidence and approved monitoring should account for wireless and cellular routes outside normal network visibility.

### 8.2 Controlled changes to information handling

**Change control** is the assessment, approval, implementation and review of proposed changes to purposes, permissions, methods, mappings, systems, services or procedures. It should link workflow, risk and finding records under Section 4.1. Individual record amendments follow Section 6.3.3.

#### 8.2.1 Define the proposed change and its scope

The proposal should distinguish current and intended arrangements and effects on future handling, retained information or both. Dependencies should include copies, derived outputs, evidence and external providers.

#### 8.2.2 Assess the impact and plan the change

Assessment should cover patient and source association, meaning, permissions, confidentiality, integrity, availability and traceability. Verification should include conversions, migration and effects on unchanged workflows.

Implementation should have temporary safeguards and recovery plans. Rollback should remain compatible with newly created information and current permissions, corrections and restrictions. Where rollback would restore a known problem or lose required information, an approved alternative should be available.

#### 8.2.3 Authorise and implement the change

Implementation requires approval; operational use requires Section 7.2 acceptance. New purposes, recipients or permissions also require Section 4 authority. Operational confirmation should have defined scope and controls.

Instructions and permissions should be made effective and communicated, with staff prepared for changed tasks. Configuration, effective periods, deviations and earlier revisions should remain traceable. Staged deployment should have progression and stopping criteria, with incomplete operations reconciled before ordinary use.

#### 8.2.4 Review the outcome and update the records

Review should compare intended and actual effects, including unintended consequences and corrective or preventive effectiveness. Workflow, permission and risk records should reflect whether the change is complete, under observation, needs correction or is withdrawn. Outstanding work should retain ownership and links to closure and acceptance. Annex A.7 illustrates an output-format change.

### 8.3 Archiving, migration and retirement

Records-management procedures should preserve security and integrity through transitions. Section 6.4.3's schedules, holds and disposal conditions remain applicable.

#### 8.3.1 Plan the transition

The plan should establish scope, ownership, destination and dependencies on source records or evidence. Active or archive placement should follow local policy while preserving retention deadlines, status and restrictions (see [Section 6.4.3](#643-retention-periods-and-controlled-disposal)).

#### 8.3.2 Arrange archiving and continued access

Archives should preserve authorised retrieval, readability, encryption and decryption, version relationships and evidence for the required period. Retrieved copies should carry current access restrictions and flags. Archives should participate in integrity, recovery and disposal arrangements.

#### 8.3.3 Transfer information and withdraw former arrangements

Migration should follow Section 8.2. Source withdrawal should follow reconciliation and acceptance of destination content, patient and source associations, history, permissions and recovery. Omissions should remain controlled, obsolete access revoked and remaining copies handled under Section 8.3.4.

#### 8.3.4 Reconcile remaining copies and close the transition

Former copies, queues, caches and provider data should be reconciled against the accepted destination and holds. Each should be retained, approved for redundant-copy removal or eligible for final disposal under [Section 6.4.3](#643-retention-periods-and-controlled-disposal).

Closure should account for destination acceptance, outstanding copies and deadlines, revoked access and disposal evidence. Hardware release also follows Section 8.3.5.

#### 8.3.5 Devices and media leaving hospital control

Repair, return, replacement, resale or disposal should begin with identification of all data-bearing components, including storage, removable media, cached reports, logs and credentials. Required records should be preserved before sanitisation appropriate to the medium, sensitivity and destination.

NIST SP 800-88 Rev. 2's clear, purge or destroy framework should guide selection, verification and validation (Section 9.2). Evidence should identify the asset, components, method and outcome, with attributable execution and release approval under Section 4.1. Deletion or factory reset alone is insufficient without demonstrated sanitisation.

Where sanitisation cannot be confirmed or is incompatible with repair, storage retention or on-site service may be alternatives. Approved residual-data transfers require necessity, protected transport, chain of custody, restricted recipient handling, incident duties and agreed return or deletion. Routine cache purging does not replace these checks. Returned configuration and firmware should pass Section 5.6's reassessment before reconnection.

### 8.4 Vulnerability, patch and support management

Security and biomedical-engineering teams should assess manufacturer advisories, disclosure channels and agency notices against current inventory and SBOM evidence. Potentially affected components should be checked for actual deployment, exposure and manufacturer advice.

Priority should reflect exploitability, observed exploitation, clinical and privacy consequences, network access and controls. Credible reports should have a confidential investigation and coordinated-disclosure route, preserving remediation evidence without unnecessary patient or exploit detail.

Local priorities under [Section 5.4.4](#544-illustrative-impact-and-response-priority-guidance) should have maximum times for triage, interim protection, deployment and escalation. Active exploitation or credible severe care impact warrants immediate assessment and risk reduction. Deployment deadlines should reflect exposure and clinical dependencies with manufacturer coordination, including authorised, expiring extensions. Urgent cases should not be deferred to routine maintenance. FDA §524B distinguishes regular updates from prompt out-of-cycle action for critical vulnerabilities presenting uncontrolled risk; hospital deadlines should support supplier arrangements within that statutory scope.

Updates should have verified authenticity and compatibility, representative interface and data-handling tests, and recovery or rollback. Deployment should follow clinical scheduling and Section 8.2 approval, with installed version and function verified and inventory updated. Unsafe, unavailable or delayed patches require tested interim controls, such as segmentation, service restrictions or suspended remote access, reviewed until remediation or retirement.

Regulated device software and dependencies should remain within assessed manufacturer-supported and validated arrangements. **Endpoint detection and response (EDR)** monitors activity and supports investigation or containment; resource use and intervention may affect clinical operation. Compatibility, intended purpose, safety, performance and regulatory effects should be assessed under [Section 2.3](#23-regulatory-applicability-and-comparison), with support and warranty implications based on actual terms.

Exceptions require clinical, technical and regulatory review and authorised residual-risk acceptance; they cannot waive legal or manufacturer obligations. Ordinary IT patching should account for device dependencies and the actual software functions of servers, workstations and gateways. Delayed supported patches require exposure reduction and escalation rather than unassessed configurations. The FDA modification FAQ, MDR Article 16 and NMPA guidance support change-specific assessment (Section 9.2).

Support expiry, including manufacturer end-of-life (EOL) and end-of-service (EOS) milestones, should be tracked and communicated to clinical and procurement owners. Continued legacy-device operation should have justified clinical need, assessed exposure, verified compensating controls, monitoring, an approved period and a funded replacement or withdrawal plan. Unsupported dependencies should be included, and failed protection or changed threats should trigger reassessment. Legacy status depends on support and protection capability rather than age alone (FDA postmarket guidance, IMDRF N70 and NMPA guidance, Section V, in Section 9.2).

### 8.5 Security incidents and clinical continuity

#### 8.5.1 Respond to an active incident

The incident plan should identify decision-makers, deputies, out-of-hours contacts and supplier support and remain available independently of the affected HIS. The incident lead should coordinate security, clinical, biomedical-engineering, privacy and communications roles.

Detection and awareness times, affected systems and care dependencies should guide evidence preservation and proportionate containment. Isolation or disconnection should be agreed with the clinical owner to avoid unmanaged loss of monitoring or treatment.

Investigation should establish entry routes and affected information. Remediation should remove malicious access, correct vulnerabilities and restore trusted operation, preserving evidence before destructive action where compatible with urgent safety. Reconnection requires technical and clinical acceptance, increased monitoring and visible residual restrictions.

Section 7.3 tracing and correction should apply, including later flags after rollback. Incident review should update controls, training and threat models (NIST SP 800-61 Rev. 3, Section 9.2).

#### 8.5.2 Assess and complete external notifications

The notification owner should assess each route promptly, preserving trigger, clock, recipient, decision and submission evidence. Parallel duties require independent assessment; initial deadlines should be met while investigation continues, with updates as facts develop.

| Route | Applicability and action |
|:--|:--|
| Hong Kong Cap. 653 | A designated operator's reportable incident affecting a critical computer system requires notification to the authority within **12 hours** of awareness if serious, or **48 hours** otherwise, and a written report within **14 days after awareness**. Serious incidents disrupt or are likely to disrupt core functions. Initial notification outside the specified form and manner requires completion of that step within 48 hours after the initial notification. Designation and system scope follow Section 2.3. |
| Hong Kong privacy | PCPD describes PDPO breach notification as voluntary and encourages timely notice. Harm assessment should determine appropriate PCPD and individual notification, protective advice and contact arrangements, alongside additional statutory, contractual or sector duties. |
| EU GDPR, where applicable | Article 33 requires controller notification to the supervisory authority without undue delay and, where feasible, within 72 hours of awareness unless risk is unlikely; processors notify the controller without undue delay. Article 34 addresses individual notification without undue delay for high risk, subject to exceptions. |
| Mainland PIPL, where applicable | Article 57 requires immediate remedial measures and notification to competent authorities and individuals for relevant actual or possible leakage, tampering or loss. Assessment should consider the individual-notification exception where measures effectively avoid harm and any authority direction. |
| Manufacturer and device vigilance | The manufacturer or local responsible person should be contacted promptly for coordinated mitigation, evidence and safety advice, alongside institutional clinical-incident procedures. Market-specific vigilance clocks apply only where the corresponding jurisdiction and legal role (user facility, manufacturer, marketing authorisation holder, distributor, using institution or Local Responsible Person) apply; hospitals should verify which duties bind them directly and coordinate promptly to support manufacturer or LRP timelines. Reference clocks include: US FDA (21 CFR Part 803, §803.10: 10 work days for US device user facilities; 5 work days for remedial-action or FDA-requested manufacturer reports; 30 calendar days for other reportable manufacturer events); EU MDR (Article 87, binding EU-market manufacturers: 2 days for serious public health threat, 10 days for death or unanticipated serious deterioration, 15 days for other serious incidents); Mainland China NMPA (SAMR & NHC Order No. 1 of 2018, covering holders, distributors and using institutions: 7 days for death, 20 days for serious injury or potential serious injury/death, 12 hours for group events with 24-hour individual reports); and Hong Kong MDACS (MDD GN-03, voluntary listing framework for Local Responsible Persons: 48 hours for serious public health threat, 10 calendar days for death or serious injury, 30 calendar days for other reportable events). |

OCCICS Code of Practice v1.0, Section 7.3, PCPD guidance, GDPR Articles 33–34, PIPL Article 57, FDA 21 CFR Part 803, EU MDR Article 87, NMPA Order No. 1 and MDD MDACS GN-03 are listed in Section 9.2.

#### 8.5.3 Maintain care during downtime and reconcile recovery

Clinical owners should define minimum safe services, downtime triggers, fallback records, communication and essential-information access. Recovery priorities should follow care dependencies, with approved recovery-time and recovery-point objectives and sufficient resources.

Staff training and joint exercises should cover loss of identity services, interfaces and external providers. Temporary records should preserve patient and encounter identity, source, event time, authorship and uncertainty.

Recovery should reconcile entries, orders and results for duplication, omissions, sequence and changed decisions before closure of the downtime period, retaining provenance and unresolved discrepancies. Ordinary use should resume only after restored services, restrictions and interfaces are confirmed safe.

## 9. Glossary and References

### 9.1 Glossary

The following definitions apply within this guideline. Section 4.3 explains their relationship to permission rules and approval boundaries.

| Term | Definition |
|:--|:--|
| HIS | Computerised hospital information system supporting clinical and administrative information management within the defined workflow. |
| Electronic connection | A direct or intermediary communication route for electronic exchange between a device and the HIS; it may be one-way or two-way. |
| Information-transfer route | Any in-scope means of moving information to another system or recipient, including electronic exchange, removable media, scanning and manual entry. |
| Cyber device | The FDA §524B(c) category: a device with sponsor-validated, installed or authorised software, internet-connectivity capability, and sponsor-validated, installed or authorised technological characteristics potentially vulnerable to cybersecurity threats. All statutory criteria apply within the submission scope in Section 2.3. |
| Legacy device | In the IMDRF N70 cybersecurity context, a device that cannot reasonably be protected against current cybersecurity threats; assessment concerns protection and support capability rather than age alone. |
| Emergency (break-glass) access | A pre-authorised, limited override for urgent care, with attributable use, recorded reason, expiry, alert and independent review under Section 4.3. |
| De-identification | Measures reducing identifiability; whether the result is anonymous or still personal data requires the assessment in Section 5.5.4. |
| Anonymisation and pseudonymisation | Anonymisation meets the applicable test for individuals no longer being identifiable. Pseudonymisation substitutes identifiers while separately held information can restore association; hospital-reversible coding remains subject to personal-data controls. |
| Authentication | Establishing the identity of a user or service. |
| Authorisation | Permission granted by a designated approving authority for an identified person, role or service to perform specified operations on specified information, for a defined purpose and under stated conditions. |
| RBAC | Role-based access control: permissions assigned to job roles, with users assigned to approved roles and duties. |
| SaMD | Software as a Medical Device: software performing a medical purpose without being part of a hardware medical device; local qualification and classification require Section 2.3's assessment. |
| Validation | Establishing through documented evidence that a system or process meets its defined requirements for the intended use. |
| SBOM | Software bill of materials identifying components and their relationships, linked to the deployed product and version. |
| MDS2 | Manufacturer Disclosure Statement for Medical Device Security, used to communicate device security capabilities for assessment. |
| Compensating control | An alternative safeguard used to reduce a defined risk when the preferred control is unavailable or unsuitable, with verified effectiveness and a review date. |
| Recovery-time and recovery-point objectives | The approved service-restoration time and required recovery point respectively; the latter expresses the tolerable data-loss interval. |
| Digital fingerprint | A hash value calculated from defined digital content using a cryptographic hash algorithm to detect unexplained changes within the selected verification scope (Section 5.2.1). |
| Middleware | An intermediary software or hardware component, such as an interface gateway or integration engine, that receives, routes or transforms clinical information between devices and the HIS (Section 5.6). |
| PACS and VNA | Picture archiving and communication system (PACS) for managing medical images, and vendor-neutral archive (VNA) for retaining clinical objects across supported systems (Section 5.6). |
| Trust boundary | A point in a workflow where the identities, systems or security protections relied upon change (Section 5.4.3). |
| STRIDE | A structured threat-modelling method examining spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege (Section 5.4.3). |
| NAC | Network access control limiting network connection according to device identity and hospital policy (Section 6.1.6). |
| EDR | Endpoint detection and response software monitoring endpoint activity for investigation or containment, subject to manufacturer compatibility on regulated devices (Section 8.4). |
| MLLP | Minimal Lower Layer Protocol used to frame HL7 v2 messages; supplies no native encryption or authentication and requires protected transport or isolation (Section 6.5.1). |
| Corrective and preventive action | Corrective action addresses a demonstrated failure and its cause to prevent recurrence (Section 7.3); preventive action addresses a potential failure before occurrence (Section 7.4). |

The definitions of acquisition, processing, storage, exchange and exposure are in Section 5.1. Digital fingerprints and processing records are explained in Section 5.2.1.

### 9.2 References

The sources below support the identified concepts and controls. Their legal and guidance status is explained in Sections 2.3–2.4. Source verification dates are 23 November 2026 for the regulatory and privacy material and 28 November 2026 for MDACS, de-identification, device modification, software applicability and selected protocol controls. Applicability and current editions should be reassessed at adoption or update.

| Source and locator | Use in this guideline |
|:--|:--|
| [FD&C Act §524B (21 USC §360n-2)](https://uscode.house.gov/us/usc/119-124/t21/s360n-2/), subsections (a)–(c) | Covered submissions, cyber-device definition, vulnerability plans, updates and SBOM in Sections 2.3 and 8.4. |
| [FDA, Cybersecurity in Medical Devices: Quality Management System Considerations and Content of Premarket Submissions](https://www.fda.gov/media/119933/download), 3 February 2026, Sections V–VII | Manufacturer design, threat modelling, testing, documentation and statutory context; Sections 2.3, 5.4.3 and 5.6. Supersedes the June 2025 guidance. |
| [FDA, Postmarket Management of Cybersecurity in Medical Devices](https://www.fda.gov/media/95862/download), 28 December 2016, Sections VI–VII | Ongoing vulnerability and risk management in Section 8.4. |
| [FDA, Cybersecurity Resources for Medical Device Manufacturers: Guidance, Resources, and FAQs](https://www.fda.gov/medical-devices/medical-device-cybersecurity/cybersecurity-resources-medical-device-manufacturers-guidance-resources-and-faqs), questions on cybersecurity changes and hospital and manufacturer cooperation | Change-specific assessment in Sections 2.3 and 8.4. |
| [EU MDR 2017/745](https://eur-lex.europa.eu/eli/reg/2017/745/oj/eng/pdf), Article 16(1)(b)–(c), Article 87, Annex I 17.2, 17.4 and 18.8; [MDCG 2019-16 Rev. 1](https://health.ec.europa.eu/document/download/b23b362f-8a56-434c-922a-5b3ca4d0a7a1_en?filename=md_cybersecurity_en.pdf), July 2020, Sections 2.6, 3–5, especially 3.6 | Manufacturer responsibilities, modification assessment, compatible operating environments, lifecycle security and serious-incident vigilance timelines in Sections 2.3, 8.4 and 8.5.2. |
| [NMPA and CMDE, 医疗器械网络安全注册审查指导原则（2022年修订版）](https://www.cmde.org.cn/flfg/zdyz/zdyzwbk/20220309085900737.html), Notice No. 7 of 2022, introduction and Sections I–VII, especially II(八) 医疗器械网络安全更新 and V (maintenance and legacy EOL/EOS) ; [official publication announcement](https://www.ccfdie.org/zryyxxw/zxdt/webinfo/2022/03/1648289422683666.htm) | Scope, registration and lifecycle comparison, remote-maintenance isolation, EOL/EOS legacy milestones, and major and minor update distinction in Sections 2.3 and 8.4. |
| [IMDRF N10, SaMD: Key Definitions](https://www.imdrf.org/documents/software-medical-device-samd-key-definitions), 2013, Section 5.1; [MDCG 2019-11 Rev. 1](https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en?filename=mdcg_2019_11_en.pdf), June 2025, Sections 2–4; [FDA, Clinical Decision Support Software](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software), January 2026, scope and Non-Device CDS criteria | Software intended-purpose assessment, jurisdiction-specific qualification and classification and relevant CDS exclusions in Sections 2.3 and 6.5.5. |
| [Department of Health, MDACS overview and procurement requirements](https://www.mdd.gov.hk/en/mdacs/listing-application/index.html); MDD *Guidance Notes GN-03: Adverse Event Reporting by Local Responsible Persons* (via [MDD](https://www.mdd.gov.hk)); [Government reply, LCQ12: Medical device administrative control system](https://www.info.gov.hk/gia/general/202611/11/P2026111100272.htm), 11 November 2026 | Voluntary listing, adverse-event reporting clocks for Local Responsible Persons, post-market framework and the distinction from Department of Health purchasing requirements in Sections 2.3 and 8.5.2. |
| [FDA, 21 CFR Part 803 (Medical Device Reporting)](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-803), §803.10 | US device user-facility and manufacturer adverse-event reporting timelines in Section 8.5.2. |
| SAMR and NHC Order No. 1 of 2018, *Measures for Monitoring and Re-evaluation of Adverse Events of Medical Devices* (医疗器械不良事件监测和再评价管理办法, effective 1 January 2019) | Mainland China adverse-event and group-event reporting timelines for holders, distributors and using institutions in Section 8.5.2. |
| IMDRF [N60 (2020)](https://www.imdrf.org/documents/principles-and-practices-medical-device-cybersecurity), [N70 (2023)](https://www.imdrf.org/documents/principles-and-practices-cybersecurity-legacy-medical-devices), [N73 (2023)](https://www.imdrf.org/documents/principles-and-practices-software-bill-materials-medical-device-cybersecurity) | Lifecycle cooperation, legacy devices and SBOM use in Sections 2.3, 5.6 and 8.4. |
| [PCPD, Personal Data (Privacy) Law in Hong Kong — A Practical Guide](https://www.pcpd.org.hk/english/resources_centre/publications/books/files/publication.pdf), Chapter 6; PDPO Schedule 1 | Hong Kong data-protection principles in Sections 5.5 and 6.4.3. |
| PCPD [access-request guidance](https://www.pcpd.org.hk/english/resources_centre/publications/files/DAR_e.pdf) and [compliance guidance, Section 6](https://www.pcpd.org.hk/english/resources_centre/publications/information_leaflet/files/data_user_no2_e.pdf); PDPO Sections 18–25 | Access and correction procedures and response periods in Section 5.5.2. |
| [PCPD, Guidance on Recommended Model Contractual Clauses for Cross-border Transfer of Personal Data](https://www.pcpd.org.hk/english/resources_centre/publications/files/guidance_model_contractual_clauses.pdf), May 2022; [section 33 briefing](https://www.pcpd.org.hk/english/education_training/organisations/workshops/files/briefing_crossborder_data_transfer.pdf) | Cross-border safeguards and commencement status in Section 5.5.3. |
| [GDPR, Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/), Recital 26; Articles 3–6, 9, 12–22, 28, 33–35 and 44–49 | Applicability, identifiability/pseudonymisation, health data, rights, assessment, transfers and breach notification in Sections 5.5 and 8.5.2. |
| PIPL, official English text [Articles 1–27](https://en.spp.gov.cn/2021-12/29/c_948419.htm), [28–50](https://en.spp.gov.cn/2021-12/29/c_948419_2.htm), [51 onward](https://en.spp.gov.cn/2021-12/29/c_948419_3.htm), including Articles 4 and 73; [CAC, 促进和规范数据跨境流动规定](https://www.cac.gov.cn/2024-03/22/c_1712776611775634.htm), March 2024 | Applicability, sensitive information, de-identification and anonymisation, assessment, cross-border processing and incident duties in Sections 5.5 and 8.5.2. |
| [OCCICS Code of Practice v1.0](https://www.occics.gov.hk/filemanager/en/content_19/CoP_en_v1.0.pdf), 1 January 2026, Sections 7.2–7.3; [operator obligations](https://www.occics.gov.hk/en/ordinance/obligations/index.html) | Cap. 653 designation-dependent response and notification in Sections 2.3 and 8.5. |
| [PCPD data-breach notification guidance and form](https://www.pcpd.org.hk/english/enforcement/data_breach_notification/files/DBN_e.pdf), June 2023 | Hong Kong privacy notification route in Section 8.5.2. |
| [PCPD, Artificial Intelligence: Model Personal Data Protection Framework](https://www.pcpd.org.hk/english/resources_centre/publications/files/ai_protection_framework.pdf), June 2024; [Checklist on Guidelines for the Use of Generative AI by Employees](https://www.pcpd.org.hk/english/resources_centre/publications/files/guidelines_ai_employees.pdf), March 2025 | AI governance, risk assessment, human oversight and staff use; controls in Sections 6.3.5 and 6.5.5. |
| [IEC 80001-1:2021](https://webstore.iec.ch/en/publication/34263); [ISO 27799:2025](https://www.iso.org/standard/84647.html); [ISO/IEC 27001:2022](https://www.iso.org/standard/27001) and [Amendment 1:2024](https://www.iso.org/standard/88435.html), public scope statements | Connected health-IT risk management and information-security management context; the access and scope statement is in Section 2.4. |
| [FDA recognition entry for ANSI/NEMA HN 1-2019, Manufacturer Disclosure Statement for Medical Device Security](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfstandards/detail.cfm?standard__identification_no=43890), scope | MDS2 as procurement assessment evidence in Section 5.6. |
| [HHS Healthcare and Public Health Cybersecurity Performance Goals](https://hhscyber.hhs.gov/cybersecurity-performance-goals.html), essential and enhanced goals | Voluntary workforce training and hospital security practices informing Sections 4.1, 6.1.6, 7.2.4 and 8.1.4. |
| [NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization](https://csrc.nist.gov/pubs/sp/800/88/r2/final), September 2025 | Sanitisation, verification and validation in Section 8.3.5. Replaces Rev. 1. |
| [NIST SP 800-53 Rev. 5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf), AC-1–AC-6; AT-2–AT-4; IA-3; SC-8, SC-23; AU-3, AU-5, AU-8, AU-9, AU-11; PE-3–PE-5; MP-2, MP-4–MP-6 | Access control, training, protected exchange, audit and retention and physical and paper safeguards in Sections 4–6. |
| [NIST SP 800-162](https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-162.pdf), Section 2.2 and Sections 3.2.2.6, 3.2.2.10–3.2.2.11 | Conditional permissions and implementation evidence in Sections 4.3 and 5.3.4. |
| [NIST Privacy Framework Version 1.0 Core](https://www.nist.gov/system/files/documents/2021/05/05/NIST-Privacy-Framework-V1.0-Core-PDF.pdf), Inventory and Mapping, Risk Assessment, Governance Policies, Data Processing Policies/Management, Awareness and Access Control categories | Information mapping, handling rules and risk identification in Sections 5.3–5.4. |
| [NIST FIPS 199](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.199.pdf), Section 3 | Separate confidentiality, integrity and availability impact assessments in Sections 5.3.1, 5.4.4 and 7.4.2; a methodological reference from the US federal context. |
| [NIST SP 800-30 Rev. 1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf), Tasks 2-4–2-6 and Appendices G–J | Likelihood, impact and safeguard assessment in Sections 5.4.4 and 7.4.2. The hospital response classes are illustrative guidance requiring local approval. |
| [NIST FIPS 180-4, Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final), publication abstract | Fingerprints in Sections 5.2.1 and 6.1.2 and Annex A.2. |
| [NIST FIPS 197, Advanced Encryption Standard](https://www.nist.gov/publications/advanced-encryption-standard-aes-0), publication abstract | Encryption example in Annex A.2. |
| [RFC 8446, TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html), Section 1 and Appendix E | Authenticated, confidential and integrity-protected transport in Section 6.5. Endpoint handling and saved-copy checks require their own controls. |
| [Google Cloud Healthcare API, HL7v2](https://docs.cloud.google.com/healthcare-api/docs/concepts/hl7v2), "MLLP and security"; [DICOM PS3.15 2026b, B.12 TLS Secure Transport Connection Profile](https://dicom.nema.org/medical/dicom/2026b/output/chtml/part15/sect_B.12.html) | Plain MLLP limitations and available DICOM transport protection in Section 6.5.1. The Google source describes its own implementation and the MLLP limitation; it is not an HL7 normative standard. |
| [DICOM PS3.18 2026c, Section 13.1: Storage Commitment](https://dicom.nema.org/medical/dicom/2026c/output/chtml/part18/chapter_13.html) | Per-instance safekeeping evidence supporting redundant local-copy removal in Section 6.4.3; clinical completeness and holds still require hospital checks. |
| [NIST SP 800-86](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-86.pdf), Section 3 | Evidence collection, examination, analysis and reporting in Section 7.3. |
| [NIST SP 800-61 Rev. 3](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf), incident-response recommendations and considerations; DE.AE-04, DE.AE-07, RS.AN-03 and RS.AN-06–RS.AN-08 | Scope estimation, investigation and protection of evidence in Section 7.3; incident response and recovery in Section 8.5. |
| [HL7 FHIR R5](https://hl7.org/fhir/R5/), overview; [Using FHIR in persistent stores](https://hl7.org/fhir/R5/storage.html), Sections 3.7–3.7.3 | Optional exchange representation in Section 2.2, distinct from a mandatory storage model. |
| [PCPD, Guidance on Personal Data Erasure and Anonymisation](https://www.pcpd.org.hk/english/resources_centre/publications/files/erasure_e.pdf), April 2014, anonymisation discussion | Identifiability and residual linking risk in Section 5.5.4. |
| [DICOM PS3.15 2026b, Annex E: Attribute Confidentiality Profiles](https://dicom.nema.org/medical/dicom/2026b/output/chtml/part15/chapter_E.html), including applicable E.3 options | Format-aware metadata and rendered-content checks in Section 6.5.5; profile use forms part of the wider de-identification assessment. |
| [Medical Protection, Storage and retention of medical records](https://www.medicalprotection.org/hongkong/guidance/medical-record-keeping) | Hong Kong clinical-record retention advice used in Section 6.4.3. |
| [FBI, Improve Cyber Resiliency](https://www.fbi.gov/investigate/cyber/ten-actions-to-improve-cyber-resiliency), logging recommendation | General-log retention baseline discussed in Section 6.4.3. |
| [U.S. EPA, Access Control Procedure](https://www.epa.gov/system/files/documents/2025-03/cio-2150-p-01.4-access-control-procedure_vwn.pdf), CIO 2150-P-01.4, March 2025, Section 5 (AC-2–AC-4) | Operational access-control procedure comparison supporting account lifecycle and permission review in Sections 4.3 and 5.3.4. |
| [Electronic Health Record Office (HKSAR), Code of Practice for Using eHealth for Healthcare — Management Executives, Administrative and Technical Staff](https://www.ehealth.gov.hk/en/healthcare-provider-and-professional/resources/code-of-practice/management-executives-adminstrative-technical-staff.html), Headings 4 and 7 | Local healthcare comparison for individual accounts, departure revocation, care-relationship access and audit logging in Sections 4.3 and 5.3.4 (programme-specific, not a universal internal HIS specification). |
| [W3C, PROV-DM: The PROV Data Model](https://www.w3.org/TR/prov-dm/), Section 5.2.1 | Conceptual entity–activity–agent derivation background supporting provenance links and three-direction tracing in Sections 6.1.5 and 7.3.2. |
| [ICH, Quality Risk Management Q9(R1)](https://database.ich.org/sites/default/files/ICH_Q9%28R1%29_Guideline_Step4_2023_0126_0.pdf), Step 4, 18 January 2023, Sections 1, 2 and 4.1 | Structural and declarative guideline-style model across this document (not a hospital HIS regulatory mandate). |

## Annex A. Illustrative Examples

These examples illustrate the main-text requirements. Hospitals should approve permissions and handling conditions for their actual workflows.

### A.1 Five activities and their relationships

*Related sections: 5.1–5.2.*

The five activities may combine, repeat and occur at different times. In the diagram, boxes represent information, machines, saved information or people; arrows identify activities. The loop represents processing within the machine.

```mermaid
flowchart LR
    I["Information"] -->|Acquisition| M["Machine"]
    M -->|Processing| M
    M -->|Storage| S["Saved information"]
    M -->|Exchange| N["Another machine"]
    M -->|Exposure| P["Person"]
```

During an EEG examination, the device captures the patient's electrical signals (**data acquisition**). It converts the captured signals into waveforms and analyses the recording to generate a report (**data processing**). The device retains the recording and report for later use (**data storage**). It sends the report electronically to the HIS (**data exchange**), which saves the received copy (**data storage**). The HIS displays the report so that a clinician can see it (**data exposure**).

If the device identifies a condition requiring a warning, analysing the recording and generating that warning are **data processing**. Playing the warning sound so that someone can hear it is **data exposure**. Sending the warning electronically to a separate nursing-station computer is **data exchange**.

### A.2 Digital fingerprints and encrypted transfer

*Related section: 5.2.1.*

**Hashing** calculates a fingerprint for comparison; **encryption** protects readability until authorised decryption. SHA-256 and AES illustrate these different functions (NIST FIPS 180-4 and FIPS 197 in [Section 9.2](#92-references)). In an EEG transfer, encryption and decryption are processing and sending is exchange. Fingerprint comparison should cover the same defined report content before encryption and after decryption; ciphertext and plaintext need not have the same fingerprint. Protection of the connection and verification of the saved report remain separate checks, illustrated in [Annex A.8](#a8-checking-a-saved-copy-after-exchange).

### A.3 Information categories and permission rules

*Related sections: Section 4 and Sections 5.3.3–5.3.4.*

In an EEG workflow, the patient-identification information, original recording, generated report and any billing information selected from it can be documented separately. Each may have different permitted operations, recipients and retention arrangements.

The following examples show how the model connects duties to permissions. The hospital should approve the actual rules, assign individual users or service identities and complete the validity and record requirements before use.

| Rule | Role or service | Information | Activity and operation | Purpose and conditions |
|:--|:--|:--|:--|:--|
| EEG-01 | Approved EEG acquisition service | Signals and patient and session information required for the examination | Acquisition of the recording | The service performs the authorised examination on the approved device with verified patient and session association and recorded firmware version. |
| EEG-02 | Approved EEG analysis service | Original recording and derived report | Processing to analyse the recording and generate a report | The approved analysis preserves input links and processing and output evidence. |
| EEG-03 | Designated record-storage service | Recording, report and associated history | Storage, backup and restoration | The service retains information under approved retention and recovery arrangements, preserving patient links and history. |
| EEG-04 | Approved device-to-HIS interface services | Patient-linked report selected for delivery | Exchange between the device and HIS | The interface uses approved identities, destinations and protected transport hops, with sending, receipt and outcome evidence. |
| EEG-05 | Medical practitioner assigned to the clinical task (RBAC) | Relevant recording, report and clinical interpretation | Exposure for review and processing to create or amend the practitioner's clinical entries | The practitioner acts within assigned clinical duty or approved on-call coverage or referral evidence, with attributable entries, amendments, audit trail and preserved history; viewing does not authorise external release. |
| EEG-06 | Nurse assigned to the patient's care | Relevant report, warning and nursing record | Exposure for care and processing to create or amend nursing entries | The nurse uses necessary information for assigned care and refers corrections outside their authority through the clinical-documentation procedure. |
| EEG-07 | Assigned administrative-release staff | Necessary device-report extract for an approved billing or claims purpose | Preparation and exposure of the approved subset | Secondary-purpose permission remains distinct from clinical viewing, with source links and release evidence preserved. |
| EEG-08 | Assigned information-release staff or approved release gateway | Approved report copy | Exposure for preparation, storage of the prepared copy and exchange to the approved recipient | The release follows approved content minimisation, hidden-metadata and gateway inspection where applicable, destination limits, retention conditions and release logging, and remains attributable. |

### A.4 Permission boundaries, risk scenarios and follow-up

*Related section: 5.4.*

The rule identifiers below refer to the illustrative permission rules in Annex A.3.

| Activity and rules | Approved example | Unauthorised, blocked or incorrect handling to examine |
|:--|:--|:--|
| Acquisition — EEG-01 | Recording the approved examination for the verified patient and session. | Extra recording outside approval; required capture fails; wrong patient association. |
| Processing — EEG-02, EEG-05–EEG-07 | A linked report or amendment within assigned duties. | Unapproved analysis or amendment; necessary processing blocked; source or history lost. |
| Storage — EEG-03, EEG-08 | Retention and recovery through the designated service and approved schedule. | Personal-cloud copy; excessive retention; unavailable records or lost recovery links. |
| Exchange — EEG-04, EEG-08 | Delivery through the approved interface to the designated recipient. | Unapproved external destination; blocked or delayed delivery; incomplete, duplicate or wrongly linked receipt. |
| Exposure — EEG-05–EEG-08 | Presentation of necessary information to the assigned audience. | Visitor sees an unattended display; needed viewing or warning blocked; incomplete or misassociated display. |

For example, a risk record **EEG-R01** could link rule **EEG-04** to the possibility that an approved transfer associates the report with the wrong patient at receipt. The workflow owner would identify the clinical and technical participants responsible for reviewing the cause and existing checks. The required outcome is preservation of the correct patient and encounter association. Findings about inadequate handling rules go to the authorising role, while interface defects go to the technical implementer. The record should retain the findings, assigned actions and links to their verification.

### A.5 Authorisation across successive operations

*Related sections: Section 4, Sections 5.3–5.4 and Section 6.1.1.*

The activity examples are combined in [Annex A.4](#a4-permission-boundaries-risk-scenarios-and-follow-up). The following case explains how authority carries across a sequence.

An approved EEG examination does not authorise every later processing purpose. Analysis of its recording for an unapproved purpose would remain unauthorised.

Conversely, an analysis service's ordinary permission to process EEG recordings does not by itself make a recording acquired without the required authorisation eligible for routine analysis. Ordinary downstream use should be held while the authorisation problem is unresolved. Specifically authorised quarantine, investigation or corrective handling may still proceed within its approved scope; it does not legitimise the original acquisition.

Authorisation and successful performance remain distinct. An approved transfer may still attach the report to the wrong patient, as illustrated by EEG-R01 in Annex A.4.

### A.6 Verification of traceability

*Related section: 7.2.*

A synthetic EEG exchange traces the report and version, sender, recipient, permission and outcome across both endpoints. Failed transmission and unconfirmed receipt are then tested; neither should appear as completed delivery. Warning evidence distinguishes generation, transmission, receipt, demonstrable presentation and acknowledgement, without treating generation or acknowledgement as proof of hearing or response. Expected and actual results and missing links support acceptance under [Section 7.2](#72-verification-and-acceptance).

### A.7 Verification following a system change

*Related section: 8.2.*

An EEG update changes the report format. The team compares representative old and new outputs against the approved mapping, including patient and session identifiers, units, omissions and saved and displayed content. Interrupted delivery and rollback are tested against records created after the update. Configuration and results support acceptance before use, with unresolved conditions retained under [Sections 7–8.2](#7-verification-and-acceptance).

### A.8 Checking a saved copy after exchange

*Related section: 6.5.*

An approved interface transfers an EEG report through an authenticated, encrypted connection. Its integrity check compares a fingerprint calculated from the receiver's complete saved copy with a protected reference for the same source version and defined content. The evidence identifies the version, algorithm, covered content and result. A mismatch or missing required evidence keeps the report pending resolution; a match proceeds to the remaining acceptance checks. The workflow may perform the comparison at either endpoint if its approved evidence and protection requirements are met.

### A.9 Indirect observation and external AI submission

*Related sections: 6.5 and 6.6.*

**Screen observed through CCTV.** A camera captures a record displayed to an authorised physician, creating an indirect exposure route. Screen placement or camera coverage should be adjusted, with remaining capture and access issues referred to facility-security and privacy owners under Section 6.6.2.

**Patient information submitted to an external AI service.** A physician copies information from a record they are authorised to view and submits it to an unapproved AI service. This is an unauthorised exchange and may expose information to additional people, depending on the provider's access arrangements. Further disclosure should be addressed, with submitted information, destination, known handling and uncertainty preserved for Section 8.5's response and notification assessment. Approved future submissions should follow Section 6.5.5's gateway and provider controls.

**Approved gateway export and reviewed return.** A clinician uses an approved service to prepare a draft summary of a selected EEG report. The gateway checks release authority and selects the agreed fields, replaces patient identifiers with a task code and keeps the mapping inside the hospital. A format-aware check detects a patient name in an attachment header and blocks release until the export is corrected. The clinician then reviews the actual outgoing content, attachments, destination and purpose; the recorded confirmation is bound to that payload. The service has approved retention and training-use settings. Returned text is labelled AI-generated and linked to the export and source version; a qualified clinician checks it before recording an accepted or amended conclusion. The original report and pending or rejected AI content remain distinguishable. The coded export is handled as personal data under [Section 5.5.4](#554-de-identification-and-re-identification-controls), with gateway and return controls in [Sections 6.5.5](#655-controlled-gateway-for-external-ai-services) and [6.3.5](#635-ai-generated-information-returning-to-the-his).

### A.10 Restoring a backup after a later problem finding

*Related sections: 6.1.3 and 6.4.1.*

A fingerprint-protected record version is backed up on Monday with a verified status. On Tuesday, it is found to be problematic and flagged. After a failure on Wednesday, Monday's version is restored in a restricted recovery stage. Its fingerprint matches the backup, confirming unchanged covered content. The team retrieves Tuesday's finding from the protected incident register and reapplies the flag before ordinary use of that record. Other independently verified services may resume in clinical-priority order. If the later finding cannot be recovered, uncertainty should remain visible and affected use restricted; any urgent clinical use needs the scoped, time-bounded decision in Section 6.4.1. Historical integrity does not establish current acceptability.

### A.11 Linked clinical records, evidence and recovery

*Related sections: 6.1.2–6.1.5, 6.4.1, 7.2.3 and 7.3.1.*

An EEG report links to the verified patient, encounter and examination. Each retained version links to its source, amendment history, relevant audit events, verification evidence and findings. For example:

| Item | Relationship |
|:--|:--|
| Report R-104 | EEG examination X-073 for patient P-018 and encounter E-205. |
| Original version RV-001 | Original report content and source evidence. |
| Corrected version RV-002 | Report R-104, previous version RV-001 and the authorised amendment. |
| Integrity check IC-031 | Exactly RV-002, its covered content, selected check method and result; algorithm and fingerprint where used. |
| Finding F-009 | Identified affected versions and the evidence for their restrictions. |

Verification and release status remain linked to the assessed version. A newer version can remain pending while an earlier version retains its historical evidence. During the restoration in Annex A.10, the later finding should be independently recoverable, resolve to the correct restored version and reapply its restriction. Missing decisions or unresolved links remain visible for review before ordinary use.

### A.12 Assessing the scope of an EEG report association failure

*Related sections: 6.1.5, 7.3.1–7.3.2 and Annex A.11.*

An EEG report belonging to patient A appears in patient B's record after passing through an interface. The initial finding identifies the source and received versions and the observed difference in patient association. The team establishes whether the interface is operating in production and preserves the relevant configuration and transfer evidence. An interface-mapping defect remains a suspected cause until investigation establishes it.

Backward tracing identifies the input, transfer operation and mapping revision. Deployment and operation records indicate that the suspect revision processed 40 reports between 09:00 and 11:00. These reports form an initial candidate set for checking across shared conditions. If the revision's deployment history is uncertain, the team examines whether the candidate period needs to extend beyond those two hours.

Comparison with preserved source records produces the following illustrative assessment:

| Result | Number of reports | Basis and handling |
|:--|:--|:--|
| Confirmed incorrect association | 3 | Source and received associations differ; identified versions should be flagged and their handling assessed. |
| Supported exclusion for this association failure | 32 | Comparison demonstrates the correct association for the failure being investigated. This result addresses that association check. |
| Potentially affected, unresolved | 5 | Comparison evidence is unavailable; uncertainty and applicable restrictions should remain pending resolution. |

Forward tracing examines recorded copies, derived outputs and relevant viewing, release or transmission within the assessed workflow and known handovers. Recorded access supports investigation of possible reliance or disclosure; it does not itself establish a clinical decision or every actual observer. Missing links remain part of the scope assessment.

Immediate measures may include holding the affected interface route, flagging identified reports, notifying the workflow owner and relevant clinical staff, and using an approved alternative transfer process. The team also assesses delays or other consequences of restricting the route. An assigned owner reviews the assessment and controls as further evidence arrives, while investigation and corrective action continue under Section 7.3.3. The numbers and times in this example are illustrative.

### A.13 Investigating an EEG report association failure

*Related sections: 6.1.5, 7.3.1–7.3.4 and Annex A.12. This is an illustrative scenario.*

An EEG report identifies patient A at source but patient B after receipt. Comparison of the source association, outgoing namespace and identifier, interface input, matching result, saved association and displayed or exported result locates the earliest demonstrated divergence.

The team assesses incorrect source selection, ignored namespaces, stale mappings, concurrent operations and display error as possible causes. For a suspected namespace collision, synthetic records with equal identifier values in different namespaces show which patient the historical configuration selects.

If evidence supports a lookup that ignored the namespace, the team corrects the rule, holds ambiguous matches and corrects confirmed misassociations through authorised procedures. Related conditions and legitimate transfers are checked, previous associations preserved and unresolved reports retained for assessment. Reverification follows Section 7.3.4.

### A.14 Implementing and verifying preventive measures

*Related sections: 7.4.1–7.4.3 and 7.2. These are illustrative scenarios.*

Reports still arrive within the required time, but increasing delays prompt preventive assessment. Suppose Section 7.4.2 selects a delay alert and an approved alternative delivery route. The team applies the following checks before controlled introduction:

| Check | Evidence sought |
|:--|:--|
| Preventive effect | Simulated delay produces the alert at the agreed threshold; the assigned response delivers the report within the workflow's required time. |
| Confidentiality | The alternative route authenticates the approved recipient and protects the transfer; unauthorised recipients are rejected. |
| Integrity | Patient association, report content and version remain correct; retries do not create conflicting or duplicate accepted reports. |
| Regression and recovery | Ordinary delivery still works; interrupted transfers retain visible status; recovery preserves current restrictions and operation history. |
| Controlled introduction | A reviewer examines the evidence; the authority approves the initial scope, monitoring and progression or stop criteria. |

A failure elsewhere can also prompt prevention before a local failure is demonstrated. The namespace-collision check in [Annex A.13](#a13-investigating-an-eeg-report-association-failure) may apply where conditions are shared; a demonstrated local misassociation follows corrective action under Section 7.3.

### A.15 Continued use of a legacy device

*Related sections: 5.6, 6.1.6, 7.2.4 and 8.4. This is an illustrative scenario.*

A clinically needed EEG device has an unsupported operating system, communicates over an unencrypted HL7 (plain MLLP) link through a vendor-supplied gateway, and cannot reasonably be protected through its original configuration. Biomedical engineering confirms the installed version and support limitation with the supplier, who confirms that no validated OS patch exists and that third-party endpoint security agents are unsupported; the security team uses available inventory and SBOM evidence to identify relevant exposure. The workflow owner assesses clinical alternatives and the effect of withdrawal.

Pending replacement, the hospital assigns a named hospital owner to the vendor gateway and proposes an isolated network zone permitting only the required HIS interface (wrapping or isolating the unencrypted HL7 hop), suspended vendor remote access, controlled maintenance media and passive monitoring. The technical and clinical teams verify that prohibited routes are blocked, required reports and alerts still arrive, patient association is preserved and downtime arrangements work. These measures reduce specified exposure; they do not restore manufacturer support.

The authorised risk owner records the remaining risks, period of continued use, review date, monitoring and escalation triggers and funded replacement plan. Failed protection or new exploitation triggers immediate reassessment and, if needed, clinical fallback and incident response. Replacement should preserve required records, establish acceptance of the receiving arrangement and complete sanitisation and release of the old device under [Section 8.3](#83-archiving-migration-and-retirement).
