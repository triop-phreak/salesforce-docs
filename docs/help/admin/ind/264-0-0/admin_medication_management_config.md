---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb89f87c54e4fdd1ae5c0d993bafc0af52a9ca3d5d80d903012d9536e92c9d5
title: Configure Patient Medication Manager for Medication Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_management_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_management_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c35a1418dae9d4cd2529eddb3722d85c01bd40029809099a2b3ce960319c337
description: Add the Patient Medication Manager Lightning component to person account record pages so that your clinicians can start using Medication Management.
products:
  - Health
release: "264"
---
# Configure Patient Medication Manager for Medication Management

Add the Patient Medication Manager Lightning component to person account record pages so that your clinicians can start using Medication Management.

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
      </table>

Based on your organization’s needs, choose to show medication reconciliation, medication therapy management, or both sections.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200003e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200003e69 ">To configure the component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200003e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Make sure you add the Patient Medication Manager component to a person account record page. Patient Medication Manager isn’t compatible with business account record pages, even if you can place the component on them.

1. Open a person account record page in the Lightning App Builder in one of these ways:
    - (Recommended.) On a person account page in your org, select **Edit Page** from the **Setup** menu.
    - From Setup, go to Account in the Object Manager and select **Lightning Record Pages**. Then, select the appropriate person account record page and click **Edit**.
    - From Setup, in the Quick Find box, find **Lightning App Builder**. Then click **Edit** for the appropriate person account record page.
2. Place the Patient Medication Manager component on your record page layout.
3. Select the component you placed on your page layout to show its properties.
4. Select a flow from the Add Medication Flow dropdown. You can select the default Add Patient Medication flow or the Add Basic Medication Details flow, or you can select a compatible custom flow that you configured.
5. Select a flow from the Medication Therapy Review Flow dropdown. You can select the default Start Medication Therapy Review flow or a compatible custom flow that you configured.
6. Select the tabs you want to view in the Patient Medication Manager.
    - For Medication Reconciliation, choose Yes or No next to Show Medication List and Show Medication Reconciliation.
    - For Medication Therapy Management, choose Yes or No next to Show Medication List, Show Comprehensive Medication Review, and Show Targeted Medication Review.
7. Select the fields to include in the Patient Medication Manager.
    
    - For Medication Reconciliation, click Select in the Medication Reconciliation Recommendation Fields and Previous Recommendation Fields sections and choose fields.
    - For Medication Therapy Management, click Select in the Medication Therapy Statement Review Fields, Clinical Detected Issue Fields, and Clinical Detected Issue Detail Fields sections and choose fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Ensure that you’ve already selected fields from the Medication Request Fields, Medication Dispense Fields, Patient Medication Dosage Fields, and Medication Statement Fields sections when configuring the component for Medication Review.
8. Sort the selected fields as required, and then click **OK**.
9. Save your configuration and activate your page.

That’s it! You don’t need to perform any extra setup for RxNorm. Your users can now start using Medication Management to perform medication reconciliation and medication therapy review.