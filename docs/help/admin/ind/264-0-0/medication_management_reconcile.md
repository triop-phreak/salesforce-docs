---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d5546795a7318a886bf6e5250bbef5a4ef17aa91f7adbe25113165520a994df
title: Reconcile a Patient’s Medications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/medication_management_reconcile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.medication_management_reconcile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 201818764e0ba1db1a0d7d9d612368b29c49d5d57eb418f0b52a46f6b5c3c6be
description: Efficiently manage and reconcile a patient’s medications list using the Medication Reconciliation tab of the Patient Medication Manager lightning component. You can easily review the patient’s medication information, identify errors, and add recommendations and notes, all from one place.
products:
  - Health
release: "264"
---
# Reconcile a Patient’s Medications

Efficiently manage and reconcile a patient’s medications list using the Medication Reconciliation tab of the Patient Medication Manager lightning component. You can easily review the patient’s medication information, identify errors, and add recommendations and notes, all from one place.

### Required Editions

To ensure that you don't miss any medications during your review, all medications are in the Pending subtab at the start of the reconciliation. As you complete your review, the state of the medication changes to either Added Recommendation or No Recommendation, and the medication appears under the Reviewed subtab. Validations prevent you from completing a reconciliation if any of the active medications is in pending state.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64655e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64655e69 ">To perform a medication reconciliation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64655e69 ">
              <ul>
                <li>Create, Read, Update, and Delete permissions on the following objects:<ul>
                    <li>Account</li>

                    <li>Medication Reconciliation</li>

                    <li>Medication Reconciliation Recommendation</li>

                    <li>Medication Reconciliation Statement Recommendation</li>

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

1. Go to the patient’s Person Account record page and click the **Medication Reconciliation** tab on Patient Medication Manager.
    
    If you can’t see the Patient Medication Manager component on your page, ask your admin to configure it for your org.
2. Click **Start Reconciliation**. The timestamp and user details are tracked for future reference and audit purposes.
3. In the Medication Review section, select each active medication and review it for medication discrepancies.
4. Based on your observations, you can add a recommendation or not.
    - Click **Add Recommendation** and specify recommendation notes for the medication. You can add more than one recommendation at a time to a medication.
        
        The status of the medication changes to Added recommendation.
    - Click **No Recommendation** if the medication doesn’t need any recommendations. Selecting this option also removes any existing recommendations for the medication.
        
        The status of the medication changes to No recommendation.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note Recommendations from previous reconciliations are not removed.
5. To add a note for the medication, go to the Notes tab, and then click **New**. Add the note and click **Done**.
6. In the Recommendations section, verify the consolidated list of recommendations, and add or remove recommendations, as needed.
7. After your reviews and recommendations are complete, click **Complete Reconciliation**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If any medications are in Review pending state, you can’t complete the reconciliation.

The medication reconciliation process is complete. The timestamp and status of the reconciliation are updated. You can now communicate your review findings and recommendations to the patient and patient’s prescriber.