---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 239984831cae5412b88fa0e7b944518185dd6b3c11ade7732b982a699e5b0037
title: Define Care Programs and Care Program Enrollees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_program_outcome_management_add_care_program_and_care_program_enrollee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_add_care_program_and_care_program_enrollee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36289953f1945bce9583194172babe1de206812e87a68ce2bfdcf588b8918b3d
description: Patient Program Outcome Management uses care program and care program enrollee as the backbone of its operation. To create a care program, define the program and the relationships and activities within it. To create a care program enrollee, define a person account.
products:
  - Life Sciences
release: "264"
---
# Define Care Programs and Care Program Enrollees

Patient Program Outcome Management uses care program and care program enrollee as the backbone of its operation. To create a care program, define the program and the relationships and activities within it. To create a care program enrollee, define a person account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44903e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44903e66 ">To create care program records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44903e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44903e66 ">To create care program enrollee records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44903e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you create records for the Account object to represent the patient.

1. Create a care program.
    1. From the App Launcher, find and select **Care Programs**.
    2. Click **New**, and enter the name of the care program.
        
        For example, create a care program called Diabetes Control for patients who have high blood sugar.
    3. If needed, select the parent program associated with the care program.
    4. Select a category for the care program.
        
        For example, to use a care program in the patient support program record, select **Patient Services** as the category.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Make sure that you add the Category field to the Care Program page layout.
    5. Enter the start date of the care program.
    6. If necessary, enter the program’s end date.
    7. Add a description for the care program.
    8. Select the status of the care program.
    9. Find and select a program sponsor, if any.
    10. Save your changes.
2. Create a care program enrollee.
    1. From the App Launcher, find and select **Care Program Enrollees**.
    2. Click **New**, and enter the name of the care program enrollee.
    3. In Care Program, select the care program record that you want to enroll the care program enrollee to.
    4. Select an account.
    5. Select the status of the care program enrollee.
    6. Save your changes.