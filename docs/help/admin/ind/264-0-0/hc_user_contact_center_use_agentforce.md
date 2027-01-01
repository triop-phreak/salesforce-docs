---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a34826638bca2170703b61c758218bd80a6e14a05301b65b37c6cb4960ccfbe0
title: Verify Eligibility and Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_contact_center_use_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_contact_center_use_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b1dc46c7a7a20a7bef50c8105c8026ed5accb567e69d48d0b1ba0206fa5f060
description: Verify a patient's eligibility and benefit details for healthcare providers. Use the agent to search for records across integrated systems and clearinghouses to confirm member eligibility. Streamline the verification process by automatically gathering required patient details and service information to confirm benefits before care is provided.
products:
  - Health
release: "264"
---
# Verify Eligibility and Benefits

Verify a patient's eligibility and benefit details for healthcare providers. Use the agent to search for records across integrated systems and clearinghouses to confirm member eligibility. Streamline the verification process by automatically gathering required patient details and service information to confirm benefits before care is provided.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61471e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61471e68 ">To manage patient registration and data retrieval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61471e68 ">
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
3. To verify a patient's eligibility or benefits, type a message in the chat asking the agent to retrieve the patient's member plan or coverage and include the patient's first name, last name, and date of birth in your request.