---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdbc17fdc0ae56cf8ea72751ad2eee59333c0b50c7e85fa9f8fe53a3f291da7e
title: Manage Patient Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_contact_center_verify_eligibility_and_benefit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_contact_center_verify_eligibility_and_benefit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cb8dc2b6edd82b7728c7bb5eafe4e22b65a04859510a67c2acf2d6c14b0c083
description: As a contact center rep, use Agentforce to manage patient demographics, related person records, and medication requests in your external Electronic Medical Record (EMR) system. Use the agent to log contact center communications and synchronize clinical data in real time using FHIR standards. Deliver personalized patient support and reduce handling time by performing updates directly from a single interface.
products:
  - Health
release: "264"
---
# Manage Patient Data

As a contact center rep, use Agentforce to manage patient demographics, related person records, and medication requests in your external Electronic Medical Record (EMR) system. Use the agent to log contact center communications and synchronize clinical data in real time using FHIR standards. Deliver personalized patient support and reduce handling time by performing updates directly from a single interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246068e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246068e68 ">To manage patient registration and data retrieval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246068e68 ">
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
3. To register a new patient, enter the patient’s SSN, given name, family name, date of birth in yyyy-mm-dd format, gender, and phone number, then ask the agent to register the patient.
    
    The agent will confirm the registration and return a summary, including the newly created patient ID.
4. To create a related person, enter the name, relationship, and other required details for the related person
    
    The agent provides a summary for your confirmation. After you review and confirm the details, the agent creates the related person record.
5. To create a medication request of a patient, Enter the medication, status, intent, subject, encounter, dosage instructions, and dose quantity. Then, ask the agent to create the request.
    
    The agent displays a summary. After you review and confirm the details, the agent creates the medication request record.

- **[Manage athenahealth Patient Details](https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_athenahealth_patient_registration.htm&release=264.0.0&type=5)**  
    Register new patients, update patient details, create patient cases, and create medication requests (prescription refills) in athenahealth directly from Health Cloud.