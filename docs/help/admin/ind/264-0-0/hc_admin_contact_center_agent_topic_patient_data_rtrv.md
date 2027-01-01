---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a13fbad31695f2ede3a7648dce80bb8c622dcdbe978c80beb458b2467ec1453
title: "Subagent: Patient Data Retrieval"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_contact_center_agent_topic_patient_data_rtrv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_patient_data_rtrv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dd53a91f306228d9ff3d8b0cb96c1415c284aac6c0dcd43ec7474380813c040
description: Provides contact center reps with real-time patient data from external EMR systems by using the US Core Data Set(USCDI) FHIR APIs during patient interactions. This data includes demographic, clinical, and administrative information, such as medical history, treatment plans, and current health status.
products:
  - Health
release: "264"
---
# Subagent: Patient Data Retrieval

Provides contact center reps with real-time patient data from external EMR systems by using the US Core Data Set(USCDI) FHIR APIs during patient interactions. This data includes demographic, clinical, and administrative information, such as medical history, treatment plans, and current health status.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">PatientDataRetrieval</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_data.htm&amp;type=5&amp;language=en_US" target="_blank">Get Patient Data from EMR</a>*</p>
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

- "Can you check in the EMR if the patient named Sarah Wilson, DOB 02/14/1985, has any lab results?"
- "What is the insurance coverage for the patient with MRN 445566 as per the EMR?"
- "Is there a discharge summary for the patient with MRN 334455 in the EMR? "