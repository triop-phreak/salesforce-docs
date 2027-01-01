---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0a316fcbe8c0b5b63bf6865df0bb301bd03172cfdee0d64e532630722d2b4ac
title: Add Clinical Information to the Patient Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_participant_management_use_patient_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_participant_management_use_patient_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae1029bee49070f0a629075aa6c022431d03dc52aa892bd030e0901bd39513c0
description: Use the patient card in the Research Study Candidates page to quickly view a candidate’s clinical data, such as medications, health conditions, allergies, and last clinical encounters. You can also add new medication requests, health conditions, allergies, and immunizations from the patient card.
products:
  - Life Sciences
release: "264"
---
# Add Clinical Information to the Patient Card

Use the patient card in the Research Study Candidates page to quickly view a candidate’s clinical data, such as medications, health conditions, allergies, and last clinical encounters. You can also add new medication requests, health conditions, allergies, and immunizations from the patient card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117975e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117975e66 ">To view and manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117975e66 ">
              <p>Clinical Trial Manager</p>
              <p style="margin-bottom:0;">Clinical Trial Coordinator</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Clinical Excellence**.
2. To add a medication request in the Patient Card:
    
    1. Click Add New Medication.
    2. Select the status of the request.
    3. Select the type of request.
    4. Select a medication or a medication code.
    5. Save your changes.
    
    See [MedicationRequest](https://developer.salesforce.com/docs/atlas.en-us.250.0.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_MedicationRequest.htm) for a full list of fields.
3. Similarly, you can follow these steps to add other clinical information as needed to the patient card.