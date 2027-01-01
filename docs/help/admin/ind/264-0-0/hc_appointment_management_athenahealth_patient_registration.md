---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e0e50b64cba5502317c6ed1c5e04934f2d0bb847d80a6a26bf16d927bc9fbbf
title: Manage athenahealth Patient Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_appointment_management_athenahealth_patient_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_athenahealth_patient_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39d946472f256928d44c66486e68bb90f0b7247444c723d3a4115a70e0ecc63a
description: Register new patients, update patient details, create patient cases, and create medication requests (prescription refills) in athenahealth directly from Health Cloud.
products:
  - Health
release: "264"
---
# Manage athenahealth Patient Details

Register new patients, update patient details, create patient cases, and create medication requests (prescription refills) in athenahealth directly from Health Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152743e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152743e66 ">To manage patient data and create medication requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152743e66 ">
              <p>Manage Contact Center for Health Cloud</p>
              <p>AND</p>
              <p>Use Contact Center AI
                Assistive Agent </p>
              <p>AND</p>
              <p>Data Cloud User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Foundation</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

1. Open the Agentforce panel and select the agent for Contact Center if it isn't selected by default.
2. To register a new patient, enter the managing organization and department name, the patient’s SSN, given name, family name, date of birth in yyyy-mm-dd format, gender, and phone number, and then ask the agent to register the patient..
    
    The agent will confirm the registration and return a summary, including the newly created patient ID.
3. To update patient details, enter the patient ID and specify the information to be updated, and then ask that the agent update the patient’s record.
4. To create a patient case (send a message to the provider or care team), enter the patient’s first name, last name, DOB, the provider’s name, and the message to send to the provider, and then ask the agent to send a message to the provider.
5. To create a medication request, enter the patient’s first name, last name, and DOB, specify the prescription to be refilled, and then ask the agent to create a refill request.
    
    A patient case is created in athenahealth with a “refill” subclass.