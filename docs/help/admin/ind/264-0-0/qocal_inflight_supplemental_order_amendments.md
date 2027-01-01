---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bde0a33a6e0d7d967c99adc010bb0bc898460d2e7d8ef6967b15b2355b08fca5
title: Modify Activated Orders Before Fulfillment in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_inflight_supplemental_order_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_inflight_supplemental_order_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a68fca877ebf1ec28c29798426f2071185abcf443496794ada4934d358464fcd
description: Use in-flight amendments or supplemental change orders to modify existing orders after activation but before fulfillment. This feature captures changes in a linked order to establish a unified order view, streamline order modification, and improve accuracy.
products:
  - Revenue Cloud
release: "264"
---
# Modify Activated Orders Before Fulfillment in Revenue Cloud

Use in-flight amendments or supplemental change orders to modify existing orders after activation but before fulfillment. This feature captures changes in a linked order to establish a unified order view, streamline order modification, and improve accuracy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d186747e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186747e73 ">To place supplemental orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186747e73 ">
              <p>Place Supplemental Orders permission set </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Sales Operations Rep permission
                group</p>
            </td>

          </tr>
        </tbody>
      </table>

## Prerequisites for Supplemental Orders

Before modifying orders, perform these setup tasks.

1. For the Order object, configure a new Superseded status. For more help, see [Create a Custom Picklist Field](https://help.salesforce.com/s/articleView?id=platform.fields_creating_picklists.htm&language=en_US).
2. Add the Change button to the order page layout. To modify an object's page layout, see [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Review these impacts when you submit an original order to DRO.

- Salesforce locks line items when the fulfillment process reaches the point of no return (PONR).
- The system locks the fulfillment plan associated with the original order.
- Submitting the supplemental order updates the original fulfillment plan instead of creating one.

![Flow chart of a supplemental transaction's path through order capture and dynamic revenue orchestrator.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qoc_supplemental_order_flow.png)

## Change an Activated Order

Update products and quantities for an activated but unfulfilled order by creating a supplemental order.

1. On the order page, select an activated order and click **Change**.
    - Salesforce creates a copy of the original order in Draft status.
    - The system copies all products, application usage assignments, order actions, relationships, attributes, and custom child entities.
    - The supplemental order appears under the Related Order list of the original order with the Related Order Type set to supplemental order.
2. From the order line dropdown, select **Configure** to reconfigure an order item.
3. Edit the product attributes.
4. Select **Save & Exit**.
    - The Supplemental Change Type column updates to Amend for edited products or quantity changes.
    - New order items receive the Add type.
    - Items without updates show the No Change type.
    - Pricing preference defaults to Skip.
5. Activate the order.
    
    The original order status changes to Superseded and the new supplemental order replaces it.