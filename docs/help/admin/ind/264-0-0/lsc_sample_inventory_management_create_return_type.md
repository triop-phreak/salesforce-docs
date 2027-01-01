---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 115527b075edd1f18707c4c4384b5db8836d80c2d1e0cc0c4fcbb1c4f22c2ddc
title: Return Sample Inventory to the Warehouse
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_create_return_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_return_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d06e89b8e2d78525305d958d8517294fcf5f9a0e143f53cecc6445f3b7f6161
description: Send damaged, obsolete, or unwanted inventory back to the warehouse from the Sample Inventory Management dashboard.
products:
  - Life Sciences
release: "264"
---
# Return Sample Inventory to the Warehouse

Send damaged, obsolete, or unwanted inventory back to the warehouse from the Sample Inventory Management dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214555e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214555e66 ">To return sample inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214555e66 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sample Inventory Management**.
2. Under Inventory Timeline, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_inventory_plus.png) and select **New Operation**.
3. Select **Return**, and click **Next**.
4. For Destination Location, select the warehouse that you want to return the samples to.
5. Select a shipping provider, and enter the name of the recipient.
6. Select the product, and enter the quantity to return.
7. Optionally, add the reason for the return.
8. Save your changes.

#### See Also

- [Customize Actions for Inventory Processes](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_actions_count_operations.htm&release=264.0.0&type=5 "Create custom actions to override buttons in the Inventory Count Assessment records and in the Inventory Operations records.")
- [Select Custom Fields to Use for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_field_sets.htm&release=264.0.0&type=5 "Use field sets to define and manage your custom fields based on your specific business needs. First, create custom fields. Then, add them to field sets to show them in the inventory count assessment types, inventory operation types, product requests, and disbursement windows.")