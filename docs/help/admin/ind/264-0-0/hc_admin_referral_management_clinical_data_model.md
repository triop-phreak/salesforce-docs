---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4646d8d67077b7daed292585d9fd6a56f865a0ebde0e4ae5730f9f538deb4f7e
title: Referral Management in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_clinical_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_clinical_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99976278093901c20bb68eb60015e74fbe2b01cb71d8db935b891d84bbc692ac
description: "Referral Management in Health Cloud centralizes the referral lifecycle to reduce administrative burden and prevent patient leakage. By connecting providers, coordinators, and patients on one intelligent platform, it replaces fragmented, manual workflows with a single source of truth: the Clinical Service Request (CSR)."
products:
  - Health
release: "264"
---
# Referral Management in Health Cloud

Referral Management in Health Cloud centralizes the referral lifecycle to reduce administrative burden and prevent patient leakage. By connecting providers, coordinators, and patients on one intelligent platform, it replaces fragmented, manual workflows with a single source of truth: the Clinical Service Request (CSR).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## The Intelligent Referral Journey

Use AI and automation to manage the full referral lifecycle across three main stages:

- Referral generation and intake
    - AI-powered document processing transforms unstructured faxes into structured CSR records.
    - Built-in referral templates automatically generate all necessary records so coordinators can begin work without manual data entry.
    - The system establishes the CSR as the single source of truth for every referral to ensure data consistency.
- Referral tracking and triaging
    - Predictive intelligence assigns scores to incoming referrals, helping coordinators focus on high-need cases that need manual review first. Referral scores aren’t quality scores. They’re based on time in the queue and listed clinical urgency, not ingested clinical data. Don’t use predictive scoring to triage emergency cases.
    - The system automatically triggers eligibility and benefits verification when insurance data is present.
    - Automation rules determine the processing stage of each referral based on verification results.
    - The platform automatically creates cases to unlock advanced capabilities like service-level agreement tracking and queue management.

- Referral coordination
    - Marketing 360 delivers intelligent, Omni-Channel outreach via SMS and email at key milestones.
    - When a CSR is created, the system sends immediate acknowledgments to both the referring provider and the patient.
    - Automated follow-ups request missing information from providers, with a reminder sent if they don’t respond within three days.
    - Multi-touch outreach prompts patients to schedule appointments after a referral is accepted, with a follow-up email sent after three days if no booking occurs.
    - The system closes the loop by automatically updating the CSR status to **Scheduled** or **Completed** based on appointment activity, providing real-time visibility to all parties.

## Who Uses Referral Management

Referral Management connects key stakeholders on a single, intelligent platform to support communication and coordinated care throughout the referral lifecycle.

 
| User Role | Key Responsibilities |
| --- | --- |
| Referring Provider | Creates and submits patient referrals to specialists within or outside the network. They receive automated acknowledgments and real time status updates at every key milestone of the referral process. |
| Referral Intake Coordinator | Manages incoming referrals by using an intelligent, prioritized worklist to triage referrals, follow up on missing information, and ensure referral acceptance. AI scoring and automation significantly reduces the need for manual research and repetitive outreach. |
| Patient | Receives timely, automated notifications regarding referral status and scheduling through their preferred communication channels. This transparency reduces uncertainty and eliminates the need for the patient to call back for manual updates. |
|   |   |

- **[Basic Clinical Service Request Setup](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_basic_clinical_service_request_setup.htm&release=264.0.0&type=5)**  
    To support common management tasks for clinical service requests (also known as referrals), configure the clinical service request page layout, configure flows, and set up paths and actionable lists.
- **[Get to Know the Referral Management Action Plan](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_action_plan.htm&release=264.0.0&type=5)**  
    Track the progress of a referral from intake to completion by using action plans. Each referral clinical service request (CSR) gets an action plan that shows which tasks are complete and which still require attention, giving intake coordinators full visibility into a referral's state without manually parsing status fields.
- **[Configure the Create Referral Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_flow.htm&release=264.0.0&type=5)**  
    Use Flow Builder to automate your referral creation process. With the Create Referral Flow, your users provide relevant patient, provider, and facility details, and the flow creates related referral records for them. Add the Create Referral flow to the patient account record page and the Clinical Service Request detail page. The flow is also available as a quick action for provider search results.
- **[Create Referrals from Inbound Documents](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_process_received_document.htm&release=264.0.0&type=5)**  
    Transform documents received by email and fax into clinical service requests. You can automate referral creation by designing a workflow that uses Intelligent Document Automation features and the Process Received Document invocable action.
- **[Configure the Clinical Service Request Page for Referral Coordinators](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_clinical_service_request_layout.htm&release=264.0.0&type=5)**  
    Schedule appointments, complete assessments, add care plans, enroll patients in care programs, and launch actions directly on a clinical service request.
- **[Set Up the Referral Management App](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_app.htm&release=264.0.0&type=5)**  
    Give referral coordinators complete visibility into key referral metrics by setting up the Referral Management app and Enhanced Analytics for Healthcare. The Referral Management app shows Referral Analytics dashboards such as Referrals Insights, Top Referrals, and Referrals Performance. These dashboards help coordinators assess the referral process efficiency and expedite patient care.
- **[Synchronize Referral Data with External EHR Systems](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_ehr_sync.htm&release=264.0.0&type=5)**  
    The Synchronize Referral Data with External EHR Systems flow writes referral data from a Clinical Service Request (CSR) record back to an external Electronic Health Record (EHR) system when a user sets the CSR status to Accepted. By using the HL7 FHIR R4 ServiceRequest resource, this integration synchronizes care transitions and referral updates in real time between Salesforce Health Cloud and external EHR systems.
- **[Automate Referrals](https://help.salesforce.com/s/articleView?id=ind.hc_referrals_clinical_data_model.htm&release=264.0.0&type=5)**  
    Create referrals by using a guided flow that gathers data and creates related records for you. Accept referrals directly from a clinical service request.
- **[Provide a Secure Referral Form to Guest Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_users.htm&release=264.0.0&type=5)**  
    Reduce incoming fax volume and delays in patient care by digitizing your referral process with an online experience for guest users. Get a guest referral website up and running quickly by customizing a prebuilt sample that guides users through creating a referral and uploading related documents.
- **[Marketing Journeys for Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys.htm&release=264.0.0&type=5)**  
    By using Marketing Journeys for Referral Management, your Referral Management team runs automated, Omni-Channel outreach that keeps patients on schedule from the moment an appointment is booked through the completed visit.
- **[Tableau Next Dashboard for Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_dashboard.htm&release=264.0.0&type=5)**  
    The Tableau Next dashboard for Referral Management gives referral leaders and coordinators a single, real-time view of the referral lifecycle from the moment a referral arrives to the completed appointment that realizes revenue. Built on Data 360 and included with Tableau Next Gen, the dashboard turns a traditionally opaque process into a measurable pipeline.
- **[Set Up Referral Management with AI Skills](https://help.salesforce.com/s/articleView?id=ind.hc_setup_referral_management_with_ai_skills.htm&release=264.0.0&type=5)**  
    Configure Referral Management through a conversation with an AI coding assistant. The assistant establishes the referral foundation, starting with internal referral management and adding automation and external intake when the required products, licenses, and integrations are available.