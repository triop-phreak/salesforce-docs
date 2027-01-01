---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d82458d7431a2f464155a5e2366eaccbf53a48e89284fa4dd8b41aa0ac9ad83a
title: Add Clinical Data to View Patient Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_medical_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_medical_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b195d238c3d717efaa4ced5d46d99dab3011d2981f9b604d4e14332808ae7056
description: Use the object’s homepage to create records for adding clinical data. This data helps site coordinators track a candidate’s medical information at a glance in the research study candidate’s lightening page. You can also use these objects in the Candidate Matching context definition to retrieve candidate’s health data for the Research Study Candidate Evaluation prompt template.
products:
  - Life Sciences
release: "264"
---
# Add Clinical Data to View Patient Details

Use the object’s homepage to create records for adding clinical data. This data helps site coordinators track a candidate’s medical information at a glance in the research study candidate’s lightening page. You can also use these objects in the Candidate Matching context definition to retrieve candidate’s health data for the Research Study Candidate Evaluation prompt template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191177e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191177e66 ">To manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191177e66 ">Clinical Trial Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191177e66 ">To view and add new requests to the patient card:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191177e66 ">Clinical Trial Coordinator</td>

          </tr>
        </tbody>
      </table>

This clinical data is also used in the built-in Prepare Candidate Details for Participant Enrollment data processing engine definition. Create records for these clinical data model objects.

- Account (Patient)
- Allergy Intolerance
- Care Observation
- Care Observation Component
- Clinical Encounter
- Clinical Service Request
- Diagnostic Summary
- Health Condition
- Patient Health Reaction
- Patient Immunization
- Patient Medical Procedure
- Patient Medication Dosage
- Medication
- Medication Request

1. From the App Launcher, find and select the object from the preceding list for the kind of record you want to create. For example, to create a record for Allegery Intolerance, find and select **Allergy Intolerances**.
2. Click **New**.
3. Enter values in the fields, as applicable.
    
    Complete all the required fields marked with an asterisk (\*).
4. Save your changes.

#### See Also

- [Add Clinical Information to the Patient Card](https://help.salesforce.com/s/articleView?id=ind.lsc_participant_management_use_patient_card.htm&release=264.0.0&type=5 "Use the patient card in the Research Study Candidates page to quickly view a candidate’s clinical data, such as medications, health conditions, allergies, and last clinical encounters. You can also add new medication requests, health conditions, allergies, and immunizations from the patient card.")