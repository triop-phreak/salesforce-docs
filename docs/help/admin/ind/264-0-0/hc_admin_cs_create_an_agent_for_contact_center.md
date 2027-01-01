---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f194bcb3a65ca4f9b3446cf55a28f2485cd8740c7bca01b8f4c170bb959c296b
title: Create an Agent for Provider Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_cs_create_an_agent_for_contact_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_create_an_agent_for_contact_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86a9251276938beeb3862c2f079e6af2684c146da173556294e5e3a1b396ab87
description: Use the Agentforce Employee Agent template to create an agent to unlock the power of Agentforce for your provider contact center reps. Add contact center specific subagents to the agent to help contact center reps manage patient interactions with real-time access to patient data.
products:
  - Health
release: "264"
---
# Create an Agent for Provider Contact Center

Use the Agentforce Employee Agent template to create an agent to unlock the power of Agentforce for your provider contact center reps. Add contact center specific subagents to the agent to help contact center reps manage patient interactions with real-time access to patient data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166616e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166616e71 ">To build an Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166616e71 ">
              <p>Contact Center Agent for Health Cloud</p>
              <p>AND</p>
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Employee Agents</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To create an agent that manages athenahealth patient details, see [Create an Agent to Manage athenahealth Patient Details](https://help.salesforce.com/s/articleView?id=ind.hc_admin_cc_create_agent_for_athenahealth_integration.htm&release=264.0.0&type=5 "To help contact center reps quickly register patients, manage patient data, create patient cases, and create medication requests (prescription refills) in athenahealth, create a contact center agent and then customize the Patient Data Management subagent.") before you begin.

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) based on the Agentforce Employee Agent template.
2. In Agentforce builder, [add these subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&type=5&language=en_US) from the asset library to the agent.
    
    - [Patient Data Retrieval](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_patient_data_rtrv.htm&type=5&language=en_US)
    - [Patient Data Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_patient_data_mgmt.htm&type=5&language=en_US)
    
    To manage athenahealth patient data, customize the Patient Data Management subagent. For instructions, see [Customize the Patient Data Management Subagent for athenahealth](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_topic_patient_data_mgmt_custmstn.htm&release=264.0.0&type=5 "Customize the Patient Data Management subagent to gather the patient data required by athenahealth from the user.").
    
    - [Eligibility and Benefit Verification for Providers](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_eligibility_and_benefit_verf.htm&release=264.0.0&type=5 "Verifies a patient's eligibility and benefits for healthcare providers.")
3. [Activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).
4. Save your changes.

- **[Subagent: Eligibility and Benefit Verification for Providers](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_eligibility_and_benefit_verf.htm&release=264.0.0&type=5)**  
    Verifies a patient's eligibility and benefits for healthcare providers.
- **[Subagent: Patient Data Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_patient_data_mgmt.htm&release=264.0.0&type=5)**  
    Manages patient-related clinical and administrative data for various purposes by interacting with Electronic Medical Record (EMR) systems. Automates FHIR-based operations, such as patient registration, communication, and medication management.
- **[Subagent: Patient Data Retrieval](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_patient_data_rtrv.htm&release=264.0.0&type=5)**  
    Provides contact center reps with real-time patient data from external EMR systems by using the US Core Data Set(USCDI) FHIR APIs during patient interactions. This data includes demographic, clinical, and administrative information, such as medical history, treatment plans, and current health status.