---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bf54ee503f0446e65a84cd24d5820c8b3a2cf1f8524b57d66a87966d6a7a08e
title: Assign Products to Subscribers in a Quote or Order in Subscriber Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_b2b_assign_products_to_subscribers_in_a_quote_or_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_assign_products_to_subscribers_in_a_quote_or_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fc8f2a5edd7908c63c9ea2fdd5b78aaae4c590203c49d1bc583199e95f890dd
description: After adding subscribers to a quote or order, browse catalogs and add products. Based on the subscribers’ selection, browse and assign the products available to all the selected subscribers at once, rather than individually. This streamlines the process when multiple subscribers require the same offer, improving quote line item and order line item scalability and performance.
products:
  - Media
release: "264"
---
# Assign Products to Subscribers in a Quote or Order in Subscriber Lifecycle Management

After adding subscribers to a quote or order, browse catalogs and add products. Based on the subscribers’ selection, browse and assign the products available to all the selected subscribers at once, rather than individually. This streamlines the process when multiple subscribers require the same offer, improving quote line item and order line item scalability and performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d16706e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16706e71 ">To browse catalogs and assign products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16706e71 ">Manage Product Catalog</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note After quote line items and order line items are created, you can't edit the subscribers.

1. Open the quote or order record.
2. On the Subscribers tab, select the subscribers and click **Browse Catalogs**.
3. If you haven’t selected the price book before, select your price book and click **Save**.
4. Select the required catalog from the catalogs list, and click **Next**.
5. In the browse products list, enter the required quantity for the product, and then click **Add** next to the product. You can add more than one product.
6. Save your changes.

The products are assigned to the subscribers.