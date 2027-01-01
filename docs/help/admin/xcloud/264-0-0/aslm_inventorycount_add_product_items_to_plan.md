---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79a824ec8e84e891492342a878548372a6bc933babdcb5253997f2100783c8ac
title: Add Product Items to an Inventory Count Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorycount_add_product_items_to_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_add_product_items_to_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f8d3e52796b459726c79c33ad8c9cba22d3eae8ced6736abe132dec77c3d449
description: "Inventory managers can easily add product items to inventory count plans and assign the inventory auditors to count the product items. For each set of product items added to a count plan, inventory managers define if the count is a blind count and provide count instructions to auditors. After product items are added to count plans, Inventory Count Plan Item records are created. These records are created or updated: Inventory Count Assessment and Inventory Count Product Item."
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Product Items to an Inventory Count Plan

Inventory managers can easily add product items to inventory count plans and assign the inventory auditors to count the product items. For each set of product items added to a count plan, inventory managers define if the count is a blind count and provide count instructions to auditors. After product items are added to count plans, Inventory Count Plan Item records are created. These records are created or updated: Inventory Count Assessment and Inventory Count Product Item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10398e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10398e58 ">To create inventory count plans:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10398e58 ">
              <p style="margin-bottom:0;">Inventory Count Manager permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

Ensure that the inventory count plan that you want to add product items to is active.

1. From the App Launcher, find and select **Product Items**.
2. If necessary, open the list view with the required product items or filter the list to find the required product items.
    
    See [Create or Clone a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&language=en_US).
3. Select product items that have the same location to add to an inventory count plan, and click **Add to Inventory Count Plan.**.
    
    A window appears where you specify plan details.
4. Find and select the inventory count plan that the product items must be added to.
5. Find and select the assignee for the count.
6. For Blind Count, select an option to indicate if the expected quantity information is hidden from the assignee during the inventory count.
    
    - Yes
    - No
    
    A blind count hides expected inventory quantities from auditors during counting to ensure unbiased results.
7. If necessary, enter a comment to give additional context, guidance, or instructions for the count.
8. Save your changes.

You receive notifications after product items are added to inventory count plans.