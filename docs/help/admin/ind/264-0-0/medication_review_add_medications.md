---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0597799f47d2efddd6c46d4a5f4c9cc9a9838d36824c812f143a8c92fbd5a01
title: Add Medications by Using the Add Patient Medication Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/medication_review_add_medications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.medication_review_add_medications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a19777b7294c651fcafe660180b15521755f6a627f773ed1e354fe22efad9813
description: You can add medications for your patients using the Patient Medication Manager lightning component. Use the Add Patient Medication flow to create medication-related records, such as Medication, Medication Statement, Patient Medication Dosage. This flow is also integrated with RxNorm so that a portion of this data entry is automated, making things easier for you.
products:
  - Health
release: "264"
---
# Add Medications by Using the Add Patient Medication Flow

You can add medications for your patients using the Patient Medication Manager lightning component. Use the Add Patient Medication flow to create medication-related records, such as Medication, Medication Statement, Patient Medication Dosage. This flow is also integrated with RxNorm so that a portion of this data entry is automated, making things easier for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143327e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143327e66 ">To add a medication:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143327e66 ">
              <p>Create, Read, and Update on these objects:</p>
              <ul>
                <li>account</li>

                <li>code set</li>

                <li>code set bundle</li>

                <li>medication</li>

                <li>medication dispense</li>

                <li>medicinal ingredient</li>

                <li>medication request</li>

                <li>medication statement</li>

                <li>medication statement detail</li>

                <li>medication dispense</li>

                <li>patient medication dosage</li>

                <li>unit of measure</li>

              </ul>
              <p>AND</p>
              <p>View All Records and Modify All Records on drug display
                terms</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Run Flows</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You also have the flexibility to add medications using a compatible custom flow that your admin has configured for you.

1. Go to the patient’s Person Account record page and click **Add Medication** on the Medication List tab of Patient Medication Manager.
    
    If you don't see the Patient Medication Manager component, ask your admin to configure it for your org.
2. Enter the name of the medication or an ingredient in the medication that you want to add, and then select it from the search result.
3. Select the brand name medication or generic medication and click **Next**.
4. Enter the prescription details for the medication and save your changes.

You see the medication in the list view of the component. If the medication doesn’t appear, try changing the filter to the appropriate status value.