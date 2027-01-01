---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15cd10973216f5e0505a215b39ebcff3e8fb86d9b82e909a0c4f35e688fe4d03
title: Submit a Request to Replenish Sample Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_create_product_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_product_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea4107c8067023c347d07e71769a4876324a6f715919bce91c5acff0088ccea9
description: When inventory runs low and you require replenishment, you can request samples in the Sample Inventory Management dashboard.
products:
  - Life Sciences
release: "264"
---
# Submit a Request to Replenish Sample Inventory

When inventory runs low and you require replenishment, you can request samples in the Sample Inventory Management dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72287e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72287e68 ">To create a product request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72287e68 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sample Inventory Management**.
2. Under Inventory Operations Timeline, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_inventory_plus.png) and select **New Request**.
3. For the product type, select **Sample**, and click **Next**.
4. Select the status of the product request.
5. Select the product that you want to replenish, and enter the quantity.
6. Save your changes.

When you receive the requested samples, confirm the receipt. After you acknowledge receipt, your inventory count is automatically updated. See [Acknowledge Received Samples from Transfers and Shipments.](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_acknowledge_received_samples.htm&release=264.0.0&type=5 "In the Sample Inventory Management dashboard, confirm the receipt of samples transferred to you from a sales rep or when your inventory is replenished. After you acknowledge receipt, your sample inventory count is updated.")

#### See Also

- [Customize Actions for Inventory Processes](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_actions_count_operations.htm&release=264.0.0&type=5 "Create custom actions to override buttons in the Inventory Count Assessment records and in the Inventory Operations records.")
- [Select Custom Fields to Use for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_field_sets.htm&release=264.0.0&type=5 "Use field sets to define and manage your custom fields based on your specific business needs. First, create custom fields. Then, add them to field sets to show them in the inventory count assessment types, inventory operation types, product requests, and disbursement windows.")