---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6995d2549af86423922ac3b160ddeebb8b6fa235962ec251d325395abae34dd7
title: Configure Patient Medication Manager for Medication Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_review_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3e188152fb1d7641205183a35f1bdc0c204e0e7018db1208a4bdb0aeb7ce8e3
description: Add the Patient Medication Manager Lightning component to person account record pages so that your clinicians can start using Medication Review. You can choose which fields appear in the component. You can also select a custom flow for adding medications instead of the default Add Patient Medication flow.
products:
  - Health
release: "264"
---
# Configure Patient Medication Manager for Medication Review

Add the Patient Medication Manager Lightning component to person account record pages so that your clinicians can start using Medication Review. You can choose which fields appear in the component. You can also select a custom flow for adding medications instead of the default Add Patient Medication flow.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209145e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209145e66 ">To configure the component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209145e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Make sure you add the Patient Medication Manager component to a person account record page. The component isn’t compatible with business account record pages, even if you can place the component on them.

1. Open a Person Account record page in the Lightning App Builder in one of these ways:
    - (Recommended.) On a person account page in your org, select **Edit Page** from the **Setup** menu.
    - From Setup, go to Account in the Object Manager and select **Lightning Record Pages**. Then, select the appropriate Person Account record page and click **Edit**.
    - From Setup, in the Quick Find box, find **Lightning App Builder**. Then click **Edit** for the appropriate Person Account record page.
2. Place the Patient Medication Manager component on your record page layout.
3. Select the component you placed on your page layout to show its properties.
4. Select a flow from the Add Medication Flow dropdown. You can select the default Add Patient Medication flow or the Add Basic Medication Details flow, or you can select a compatible custom flow that you configured.
5. Click **Select** in these sections and choose the fields you want to include:
    - Medication Request Fields
    - Medication Dispense Fields
    - Patient Medication Dosage Fields
    - Medication Statement Fields
6. Sort the selected fields as required, and then click **OK**.
7. When you’re done, save your configuration and activate your page.

That’s it! Your users can start using Medication Review now. No additional configuration is required to enable the RxNorm integration.