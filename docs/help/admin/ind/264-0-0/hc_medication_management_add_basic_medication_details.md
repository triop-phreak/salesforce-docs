---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d169a1a83651711292b63c3a1d0240e18736404f0b6b7faac17d5f3af3ce8922
title: Add Medications by Using the Add Basic Medication Details Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_medication_management_add_basic_medication_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_medication_management_add_basic_medication_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d7c878b33c95b59a6cecd877f71c388ae9a06cc81a3cf2543552ae6f114e499
description: Use the single-step Add Basic Medication Details flow to quickly add medications for your patients. The flow is integrated with RxNorm, so you can easily find and select the right branded or generic medication. And if you need to add detailed information about a medication, you can do so later on the medication record.
products:
  - Health
release: "264"
---
# Add Medications by Using the Add Basic Medication Details Flow

Use the single-step Add Basic Medication Details flow to quickly add medications for your patients. The flow is integrated with RxNorm, so you can easily find and select the right branded or generic medication. And if you need to add detailed information about a medication, you can do so later on the medication record.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100909e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100909e66 ">To add a medication:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100909e66 ">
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

Note The Add Basic Medication Details flow is a simplified version of the Add Patient Medication flow.

1. Go to the patient’s person account record.
2. Click **Add Medication** on the Medication List tab of Patient Medication Manager.
    
    If you don't see the Patient Medication Manager component, ask your admin to configure it.
    
    The Add Basic Medication Details flow is triggered.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you aren’t sure if your admin has configured the Add Basic Medication Details flow for your org, contact your admin for confirmation.
3. Enter the name of the medication or an ingredient in the medication to add, and then select it from the search result.
4. Select the brand name medication or generic medication and click **Add**.

That’s it! You see the medication in the list view of the component. If the medication doesn’t appear, try changing the filter to the appropriate status value. You can revisit the medication later and enter the prescription and other details.