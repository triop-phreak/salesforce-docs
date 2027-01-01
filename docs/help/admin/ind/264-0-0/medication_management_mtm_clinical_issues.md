---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edaaf06bec1ac1c9efa6fa02f7ceece33e931ebeb73147e90e309bd6c56d0392
title: Detect Clinical Issues with Patient’s Medications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/medication_management_mtm_clinical_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.medication_management_mtm_clinical_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ee50dab2cf5802b9072642c99996a1ea42dc35f0d34577acdee1576047d112d
description: Proactively prevent medication-related adverse events and enhance patient safety by identifying any actual or potential clinical issues with your patient’s medications or treatment. When you detect clinical issues, such as incorrect dosage or treatment frequency, inform your patients and help them understand their medications and treatment better.
products:
  - Health
release: "264"
---
# Detect Clinical Issues with Patient’s Medications

Proactively prevent medication-related adverse events and enhance patient safety by identifying any actual or potential clinical issues with your patient’s medications or treatment. When you detect clinical issues, such as incorrect dosage or treatment frequency, inform your patients and help them understand their medications and treatment better.

### Required Editions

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175825e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175825e66 ">To detect clinical issues</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175825e66 ">
              <ul>
                <li>Create, Read, and Update permissions on the following objects:<ul>
                    <li>Account</li>
                    <li>Medication Therapy Review</li>
                    <li>Medication Therapy Statement Review</li>
                    <li>Medication Therapy Statement Review Issue</li>
                    <li>Clinical Detected Issue</li>
                    <li>Clinical Detected Issue Detail</li>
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

1. On a patient’s Person Account record, go to the Clinical Detected Issue subtab under the Comprehensive Medication Review or Targeted Medication Review tab.
2. Click **New Clinical Issue** and add your observations.
    1. Select the identification start and end dates.
    2. Select the status, severity, and category of the issue.
3. Add additional details and notes about the issue.
4. If the issue is medication-related, select one or more medications from the Related Medications section.
5. Save your changes.

That’s it. The clinical issue you identified during the review is now recorded and added to the patient’s medication therapy review record. These details are also shared as part of the summary document that’s sent to the patient at the end of the comprehensive medication review.