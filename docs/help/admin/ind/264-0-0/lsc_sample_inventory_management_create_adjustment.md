---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c08583c63979cb5b5638b66fd125d087c5123dbd3018175b949f6fcd53b996c4
title: Manually Adjust a Sample Inventory Count Discrepancy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_create_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9681c54d632a5634fdcceddce87202836356c2f4f061eabc0644d3e6aae3f4b
description: To rectify an inventory count error, you can manually adjust the count in the Sample Inventory Management dashboard.
products:
  - Life Sciences
release: "264"
---
# Manually Adjust a Sample Inventory Count Discrepancy

To rectify an inventory count error, you can manually adjust the count in the Sample Inventory Management dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160106e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160106e68 ">To adjust the inventory count:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160106e68 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

There are two scenarios where you submit adjustments. The first scenario is an automatic adjustment made by the system in response to an inventory count assessment discrepancy. When there’s a difference between the system count and the actual count, the system adjusts the shortfall or surplus and ensures that your inventory count remains up-to-date and accurate at all times. The second type of adjustment is a manual adjustment that sales reps must do to rectify disbursement errors made during visits.

To manually adjust for an error during disbursement, create an Adjustment type inventory operation.

1. From the App Launcher, find and select **Sample Inventory Management**.
2. Under Inventory Timeline, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_inventory_plus.png) and select**New Operation**.
3. Select **Adjustment**, and click **Next**.
4. Select the product, and enter the quantity.
5. Optionally, add the reason for the adjustment.
6. Save your changes.

#### See Also

- [Customize Actions for Inventory Processes](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_actions_count_operations.htm&release=264.0.0&type=5 "Create custom actions to override buttons in the Inventory Count Assessment records and in the Inventory Operations records.")
- [Select Custom Fields to Use for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_field_sets.htm&release=264.0.0&type=5 "Use field sets to define and manage your custom fields based on your specific business needs. First, create custom fields. Then, add them to field sets to show them in the inventory count assessment types, inventory operation types, product requests, and disbursement windows.")