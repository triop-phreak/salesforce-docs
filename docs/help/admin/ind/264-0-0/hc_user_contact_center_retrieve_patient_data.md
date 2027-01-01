---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91c6b1b7dd2872d4bcbfa2985f1b351591b33aa26452b71fc5a113d4b57bb9c9
title: Retrieve Patient Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_contact_center_retrieve_patient_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_contact_center_retrieve_patient_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce306472a87dd2b58d58b0789e164f81fb339a183626519f1faba5452fc2f208
description: Retrieve demographic, clinical, and administrative patient data from external Electronic Medical Record (EMR) systems. Streamline workflows and reduce handling time by accessing comprehensive patient profiles from a single interface. Use this agent to eliminate manual lookups and deliver personalized support based on real-time EMR data.
products:
  - Health
release: "264"
---
# Retrieve Patient Data

Retrieve demographic, clinical, and administrative patient data from external Electronic Medical Record (EMR) systems. Streamline workflows and reduce handling time by accessing comprehensive patient profiles from a single interface. Use this agent to eliminate manual lookups and deliver personalized support based on real-time EMR data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105284e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105284e68 ">To manage patient registration and data retrieval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105284e68 ">
              <p>Manage Contact Center for Health Cloud</p>
              <p>AND</p>
              <p>Use Contact Center AI
                Assistive Agent </p>
              <p>AND</p>
              <p>Data Cloud User</p>
              <p>AND</p>
              <p>Health Cloud
                Foundation</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The agent uses public FHIR APIs to retrieve patient data in real time, including demographic data, clinical records such as prescriptions, lab results, health conditions, procedures, referrals, and care plans, and administrative data such as visit encounters, coverage, and eligibility and benefit details from any certified EMR such as Epic, Oracle Cerner, and AthenaHealth. Data retrieval has been tested in the publicly available sandbox environments of these EMRs.

The agent leverages a pre-packaged [MuleSoft API](https://anypoint.mulesoft.com/exchange/org.mule.examples/generic-fhir-client-api/minor/1.2/console/method/%233963/) to interact with these FHIR endpoints. To enable the integration, provide the EMR-specific FHIR base URLs and credentials outlined on the [MuleSoft setup](https://www.mulesoft.com/exchange/org.mule.examples/generic-system-app/minor/1.3/pages/hb1-pmy/Setup/) page.

1. From the App Launcher, find and select **Contact Center**.
2. Open the Agentforce panel and select the agent for Contact Center if it isn't selected by default.
3. To get patient data, type a message in the chat asking the agent to retrieve the patient's data and include the patient's Medical Record Number(MRN) in your request.
    
    The agent will retrieve the patient's information from the external EMR system and return the summary of key patient details, including demographics, visit history, and any available care information.