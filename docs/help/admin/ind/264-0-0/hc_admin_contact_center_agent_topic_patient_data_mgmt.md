---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b569d9a8233e9119bff2cc1364192f20f78e5f473f7291715cf6ad5079b0007a
title: "Subagent: Patient Data Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_contact_center_agent_topic_patient_data_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_patient_data_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d22e85e02aa826ab867eef739fac0d8ed520aa09af0f211401284ec06cb9144d
description: Manages patient-related clinical and administrative data for various purposes by interacting with Electronic Medical Record (EMR) systems. Automates FHIR-based operations, such as patient registration, communication, and medication management.
products:
  - Health
release: "264"
---
# Subagent: Patient Data Management

Manages patient-related clinical and administrative data for various purposes by interacting with Electronic Medical Record (EMR) systems. Automates FHIR-based operations, such as patient registration, communication, and medication management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud Add-on license</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PatientDataManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_generate_fhir_payload.htm&amp;type=5&amp;language=en_US" target="_blank">Generate FHIR Payload</a>*</p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_register_a_patient.htm&amp;type=5&amp;language=en_US" target="_blank">Register a Patient in EMR</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_hc_generate_patch_fhir_payload.htm&amp;language=en_US&amp;type=5" target="_blank">Generate Patch FHIR Payload*</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_hc_execute_generic_emr_request.htm&amp;language=en_US&amp;type=5" target="_blank">Execute Generic EMR Request</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_hc_generate_emr_data_fetch_request.htm&amp;language=en_US&amp;type=5" target="_blank">Generate EMR Data Fetch Payload*</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_agentforce_for_contact_center.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Provider Contact Center</a></td>

          </tr>
        </tbody>
      </table>

_\*This action executes one or more prompt templates._

## Examples of Utterances That Trigger This Subagent

- "Register a new patient in the EMR with MRN 123456, given name John, family name Doe, DOB 03/25/1990, Gender Male."
- "Create a patient in EMR with SSN 01-022-2333."
- "Create a patient in EMR."
- "Fetch the patient with the following details."
- "Create a related person: Rahul Verma as Father for the above patient."
- "Updated the marital status to "Married" for the above patient."
- "Fetch the medication requests for patient with Name."

- **[Customize the Patient Data Management Subagent for athenahealth](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_topic_patient_data_mgmt_custmstn.htm&release=264.0.0&type=5)**  
    Customize the Patient Data Management subagent to gather the patient data required by athenahealth from the user.