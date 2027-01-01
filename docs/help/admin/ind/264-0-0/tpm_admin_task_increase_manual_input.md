---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 892be26d61e15643afd3729564eac4c51910471409ee070d40cf5d1f5481dd9f
title: Increase Manual Inputs for Account Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_increase_manual_input.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_increase_manual_input.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2549e6c948881af9c0c39eb6fdcd7cecad87bf4a55ee1d6ddced2882ff7247d
description: By default, you can enter up to 5000 Manual Inputs for an account plan. However, if this limit isn’t sufficient, increase the limit for the manual input for account plans to 1,00,000.
products:
  - Consumer Goods
release: "264"
---
# Increase Manual Inputs for Account Plans

By default, you can enter up to 5000 Manual Inputs for an account plan. However, if this limit isn’t sufficient, increase the limit for the manual input for account plans to 1,00,000.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56472e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56472e66 ">To increase manual input for account plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56472e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Considerations before increasing the manual input limit for account plans.

- After you’ve increased the manual input limit for account plans, you can’t undo the changes.
- When you increase the manual input limit, the system uses large arrays to manipulate the manual Inputs, and the performance for Lightning Locker is impacted when working with large arrays. So, we recommend you to enable Lightning Web Security (LWS) after ensuring that all your Aura and Lightning Web Components (LWC) work fine when LWS is enabled.
- Because increasing the manual input limit increase changes the storage of manual inputs from Salesforce to CG processing services, you can’t access or manipulate manual inputs in APEX code. You can customize or manipulate manual inputs in the user interface by using the APIs provided by the tpm-account-plan LWC. For more information about the APIs, see [TPM Account Plan LWC Reference](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/tpm_account_plan_component_referance.htm?q=account%20plan).

1. From the App Launcher, find and select **Sales Organization**.
2. Click a sales organization.
3. For Manual Inputs in CGPS, include **Account Plan**.
    
    Before increasing the limit, ensure that you’ve added the Manual Inputs in CGPS field to the Sales Organization page layout.
4. Save your changes.
5. To synchronize the configuration records to the CG processing services, from the App Launcher, find and select **SF Data Sync**, and sync your configuration.
    
    Monitor the sync status in Batch Run Status, and only after the sync is complete, the manual input limit for account plans is increased to 1,00,000.