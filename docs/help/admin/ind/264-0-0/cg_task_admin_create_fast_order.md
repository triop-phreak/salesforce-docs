---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54c3fb281f717602ea38d2f0a8e6cafd9698cfb32b8d3c6d799e76f04ebb581f
title: Create Fast Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_fast_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_fast_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62f3d244ddaa01a13e8e941baffc48a628e87d2688e9a92518f99b484306d5c5
description: For large orders, use the Fast Order option to quickly search and order products. The option is available for all product selector groups in an order disposal list.
products:
  - Consumer Goods
release: "264"
---
# Create Fast Order

For large orders, use the Fast Order option to quickly search and order products. The option is available for all product selector groups in an order disposal list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24937e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24937e63 ">To create fast orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24937e63 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Order Item screen, for tablet devices, tap **Fast Order**. Or, for mobile devices, from the context menu, select **Fast Order**.
    
    The system determines the list of products based on these conditions:
    
    - If Fast Order is triggered from the Clear Filter view in a promotional order, then the products that fulfill all of these criteria are valid:
        - Shown in the All tab of the order disposal list
        - Belong to main item template
        - Don't have a selectable promotion reference
    - If Fast Order is triggered for a selectable promotion, then the products that the system shows on the All tab of the order disposal list when promotion is in context are valid.
    - If Fast Order is triggered for a non-promotional order, then the products that the system shows on the All tab of the order disposal list and belong to the main item template are valid.
2. Select a product, and then enter a quantity.
    
    The considerations for an entered quantity are:
    
    - Maximum four digits and no decimal
    - Negative quantity is considered as zero
    - Zero is allowed as a valid quantity
3. Add more products, if necessary.
    
    If you add the same product with a different quantity, the system overrrides the previously entered value.
4. Tap **Done**.