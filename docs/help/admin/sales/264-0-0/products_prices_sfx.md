---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58d20cecfa7b40869e89dd6956602045ead25213dc5cda318ed37276ce8dd688
title: Set Product Prices in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/products_prices_sfx.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.products_prices_sfx.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28d2a971247900430cc6133047e090b7530e5722da45163938bdc574193bfbcf
description: Track different types of prices for each of your products to fit the way you sell to different market segments and customers.
products:
  - Sales Cloud
release: "264"
---
# Set Product Prices in Lightning Experience

Track different types of prices for each of your products to fit the way you sell to different market segments and customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Products, product schedules, price books, and quotes available in: both Salesforce Classic and Lightning Experience</td><td class="slds-cell-wrap" style="vertical-align:top;">Orders available in Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Products, product schedules, price books, and orders available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td><td class="slds-cell-wrap" style="vertical-align:top;">Quotes available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21656e97">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e97 ">To set prices on products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e97 ">
              <p>Edit on products </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on Price Books</p>
            </td>

          </tr>
        </tbody>
      </table>

## Set Standard Prices in the Standard Price Book

1. Select a product.
2. On the product page, in the Price Books related list, click **Add Standard Price**. If you’ve already added a standard price, change it by clicking **Edit** in the Show More menu.
3. Enter the new standard price in the List Price field.
4. To make this price available to products on opportunities, quotes, or other custom price books, select **Active**.
5. Save your changes.
    
    The standard price is automatically associated with the product in your standard price book.

## Set List Prices in Custom Price Books

1. Select a product.
2. On the product page, in the Price Books related list, click **Add to Price Book**.
3. Choose the price book and currency for the new list price, and then click **Next**.
4. Enter the list price. Or, to make the price in the selected price book match the standard price, select **Use Standard Price**.
5. To make this price available when users add the product to opportunities or quotes, select **Active**.
6. Save your changes.

## Edit a PriceBook Entry

Click **Edit** next to a price book record in any of these locations.

- The price book detail page, in the Products related list
- The product detail page, in the Price Books related list

For information about fields, see [Product, Price Book, Price Book Entry, and Product Schedule Fields](https://help.salesforce.com/s/articleView?id=sales.products_fields.htm&release=264.0.0&type=5 "Products, price books, and product schedules have the following fields. The availability of fields depends on how Salesforce is set up.").