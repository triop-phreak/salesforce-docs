---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcbf3f9c3f28f63283b6a17acdd6a9d580e105976048b19a5cd5452d5a7b4121
title: Add Products to the Assortment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_add_products_to_assortment.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_add_products_to_assortment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25f2c814448f72ef15e1d32b675796d36bd6cd41c8a403388e5aecd8067416e8
description: Add valid products to an assortment to define the SKUs that customer accounts or warehouse locations are authorized to order.
release: "264"
---
# Add Products to the Assortment

Add valid products to an assortment to define the SKUs that customer accounts or warehouse locations are authorized to order.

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

1. Open the assortment record that you created.
2. On the **Related** tab, in the Assortment Products related list, click **New**.
3. Select the product (Product2) to add to the assortment.
4. (Optional) Set the **Valid From** and **Valid To** dates for individual product eligibility.
5. Select **Active**.
6. Save your changes. Repeat this step for all products included in the listing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note Assortments define the product catalog subset that customer accounts or warehouse stock points are authorized to buy. During order creation, the system evaluates assortments to prepopulate the line-item grid or enforce closed listing rules.