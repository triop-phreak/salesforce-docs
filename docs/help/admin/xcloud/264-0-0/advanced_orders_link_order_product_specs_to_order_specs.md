---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed5cb5a5d4d7492cc83530da5f1643406f14fcdf1977f5b37d655318c0a322cb
title: Link Order Product Specifications to Order Specifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_link_order_product_specs_to_order_specs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_order_product_specs_to_order_specs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff8dab740d6f6d40b1d9cca565e24a55ede61ab373122530ca1cb2b70870cee4
description: Associate Order Product Specifications (OrderItemSpec) with Order Specifications (OrderSpec) using the junction object OrderSpecOrderItemSpec to define which item types are permitted within an order template.
release: "264"
---
# Link Order Product Specifications to Order Specifications

Associate Order Product Specifications (OrderItemSpec) with Order Specifications (OrderSpec) using the junction object OrderSpecOrderItemSpec to define which item types are permitted within an order template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Order Specifications**.
2. Open the target Order Specification record (for example, Standard Wholesale Order).
3. On the **Related** tab, locate the Order Product Specifications related list (junction object: OrderSpecOrderItemSpec).
4. Click **New**.
5. Select the Order Product Specification to associate with this template (for example, Standard Sale Item or Promotional Sample Item).
6. (Optional) Set the Display Sequence to define the order in which item types appear in selection dropdowns.
7. Set the status to **Active**.
8. Save your changes. Repeat this process for all item specifications permitted for this order template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note When a sales rep selects an order template during order capture, the system checks OrderSpecOrderItemSpec junction records to restrict line-item entry. Reps can only add products using item templates explicitly linked to that order specification.