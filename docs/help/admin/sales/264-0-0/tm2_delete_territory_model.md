---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f8f05ade9f9a20c725989d269e24f928961752abfd9050304f2df3b813c661f
title: Delete a Territory Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_delete_territory_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_delete_territory_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05890bb42b865ed0f2a5743021b721248a97575b67336d70c7103cd5ada0a2aa
description: Delete a territory model if your team no longer actively uses the model for territory management or reference. You can’t delete an active territory. The model must be in Planning or Archived state.
products:
  - Sales Cloud
release: "264"
---
# Delete a Territory Model

Delete a territory model if your team no longer actively uses the model for territory management or reference. You can’t delete an active territory. The model must be in Planning or Archived state.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17648e73">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17648e73 ">To delete a territory model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17648e73 ">
              <p style="margin-bottom:0;">Manage Territories AND View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Deleting a territory model also deletes all its associated territories and account assignments. You can’t cancel the process or restore a deleted model. The process can take several hours, so we send you an email when it’s complete.

Before you delete a territory model, reassign opportunity splits and opportunity product splits to territories in an active territory model, or remove territory associations. To perform the territory reassignment, we recommend using the [filter-based opportunity territory assignment tool](https://help.salesforce.com/s/articleView?id=sales.tm2_enable_ota.htm&type=5&language=en_US). You can also reassign territories manually or by using Data Loader.

1. From Setup, enter Territory Models in the Quick Find box, then select **Territory Models**.
2. Find the model in the list. Check the value in the **State** column to make sure that the model is in the Planning or Archived state.
3. Click **Del**.
4. Later, check your email for confirmation that the deletion process is complete.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")