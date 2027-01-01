---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbe2a4913728489331cf6e651079f7ff8841874ff6ec295e59c8e3b8f7ae842c
title: Assign Products to Locations in a Quote or Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_browse_catalogs_and_assign_products_to_locations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_browse_catalogs_and_assign_products_to_locations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2150840abef502fe971ff383d5e00c82e27f174643720d82fc7443a322a36cbb
description: After adding locations to a quote or order, browse catalogs and add products. Based on the locations’ selection, browse and assign the products available to all the selected locations at once, rather than individually. This streamlines the process when multiple locations require the same offer, improving quote line item and order line item scalability and performance.
products:
  - Communications
release: "264"
---
# Assign Products to Locations in a Quote or Order

After adding locations to a quote or order, browse catalogs and add products. Based on the locations’ selection, browse and assign the products available to all the selected locations at once, rather than individually. This streamlines the process when multiple locations require the same offer, improving quote line item and order line item scalability and performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107612e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107612e69 ">To browse catalogs and assign products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107612e69 ">
              <p style="margin-bottom:0;">Manage Product Catalog</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Once quote line items and order line items are created, you can't edit the Locations.

**Note:** Locations or sets of locations apply only to the Browse Catalog session before adding the product. After you add a product, if you need to add more products to different locations, you must browse the catalog again.

1. Open the quote or order record.
2. On the Locations tab, select the locations and click **Browse Catalogs**.
3. If you’ve not selected the price book before, select your price book and click **Save**.
4. Select the required catalog from the catalogs list, and click **Next**.
5. In the browse products list, enter the required quantity for the product, and then click **Add** next to the product. You can add more than one product.
6. Save your changes.
    
    The product(s) are assigned to the locations.