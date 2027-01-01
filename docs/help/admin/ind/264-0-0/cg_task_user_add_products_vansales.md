---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce1dae5f4b99ec401602c7aa1ab428bd55a2534ee30d8dfd8cacb9114caab016
title: Add Products or Scan Products for Van Sales Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_add_products_vansales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_add_products_vansales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25c39399ac89f4b61d3c449f67984714286880456693cf91bca03fb27bf2837f
description: You can include new products for van sales orders.
products:
  - Consumer Goods
release: "264"
---
# Add Products or Scan Products for Van Sales Orders

You can include new products for van sales orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21672e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21672e66 ">To add or scan products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21672e66 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile App</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Delivery Cockpit, select an order from the Orders card.
2. On the Orders Overview page, select an order.
    
    Only orders that aren't yet released are available for selection.
3. On the Order page, tap **Add Products**. Or, to scan and add products, tap **Scan Product**.
    
    If you scan the product, it’s added with a default quantity. When you scan the product more than once, the scan increments the product quantity based on the scanning increment configuration that the admin sets.
4. Search for a product in the product list. You can search for a product using the product description, product code, or GTIN number on the search bar. Alternatively, you can use the advanced search filters to search for a product with various filter criteria.
5. To add a product, select the product. If the product is already added, the app doesn’t add the product again. Instead, the product is highlighted on the Order page.
6. To add the product quantity, update the product quantity on the Order page. The app only adds the product to the order when you update the product quantity for the default or other Unit of Measure(s).