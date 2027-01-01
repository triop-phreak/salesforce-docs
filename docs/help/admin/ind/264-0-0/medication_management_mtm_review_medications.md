---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e53a67bd0a3af9af60676f9f7bd2ce4ef99c4ba5dbae1a5775e71e4c39ea9d8
title: Review Your Patient’s Active Medications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/medication_management_mtm_review_medications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.medication_management_mtm_review_medications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de68a5e3a623d6983b3ae6ec6d83581ccedb6cca4c1c620df29e6a0028540fc2
description: Review and verify the safety of all of your patient’s active medications to help improve health outcomes. Help your patients understand their medications better and address any of their concerns during the medication therapy review.
products:
  - Health
release: "264"
---
# Review Your Patient’s Active Medications

Review and verify the safety of all of your patient’s active medications to help improve health outcomes. Help your patients understand their medications better and address any of their concerns during the medication therapy review.

### Required Editions

By assessing and evaluating all prescription and over-the-counter medications, you can determine if they’re appropriate and effective at treating a patient’s medical conditions and achieving goals of care.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and the Medication Management Add-On license</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78139e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78139e69 ">To review medications</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78139e69 ">
              <ul>
                <li>Create, Read, and Update permissions on the following objects:<ul>
                    <li>Account</li>
                    <li>Medication Therapy Review</li>
                    <li>Medication Therapy Statement Review</li>
                    <li>Medication Therapy Statement Review Issue</li>
                    <li>Clinical Detected Issue</li>
                    <li>Clinical Detected Issue Detail</li>
                    <li>Care Plan</li>
                    <li>Care Plan Activity</li>
                    <li>Care Plan Template</li>
                    <li>Action Plan Template</li>
                    <li>Action Plan Template Assignment</li>
                    <li>Medication Statement</li>
                    <li>Medication Statement Detail</li>
                    <li>Medication Request</li>
                    <li>Medication Dispense</li>
                    <li>Patient Medication Dosage</li>
                  </ul>
                </li>

                <li>Run Flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the Medication Review subtab under the Comprehensive Medication Review or Targeted Medication Review tab.
2. Review each of a patient’s active medications and add or update the necessary details.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note In a comprehensive medication review, select **Medication review complete** after reviewing each medication. The medication moves from Pending to Reviewed state.
3. Add a clinical issue to any medication if you detect that the patient is facing an issue due to the medication.
4. Add a to-do list with a set of recommended tasks for a specific medication, to help your patient address the health condition.
5. If you find any gaps in the patient’s medication regimen, work with your patient to add or update medications.

After reviewing all medications, move on to detecting clinical issues.