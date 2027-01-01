---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b6838c1093f09fa282c2f2995d501a2dcf3c36d40f2a814b2acd6d4447a74d4
title: Modify Order Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_order_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_order_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 476e71b5b948dcd905c34d9b48978ef49e37098042920e33f0b784e91d678f0b
description: To order a product, enter a quantity. You can capture items based on multiple units of measures. The system supports all logistical units that are related to a product, such as consumer units, sales units, layer, and pallets.
products:
  - Consumer Goods
release: "264"
---
# Modify Order Items

To order a product, enter a quantity. You can capture items based on multiple units of measures. The system supports all logistical units that are related to a product, such as consumer units, sales units, layer, and pallets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13942e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13942e63 ">To modify order items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13942e63 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Orders page, tap a product.
2. Make the required changes, such as change the item type, give a discount, or define a special price.
    
    The line item modification behavior is controlled by the customer extension and order item templates settings. The order of preference is controlled by customer-level settings and then order item template-level settings.