---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16bc88efa9149340bbbce3f37832d7a22c70b27254282cd307ba567847b8960f
title: Add Products to Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/products_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.products_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55c08293439fe1f417bbe52412761134c23a44ae1389322b17f55de45654374c
description: Track what’s selling and in what quantity by adding products to opportunities. Then maintain accurate records by updating the quantities and prices of the products.
products:
  - Sales Cloud
release: "264"
---
# Add Products to Opportunities

Track what’s selling and in what quantity by adding products to opportunities. Then maintain accurate records by updating the quantities and prices of the products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26550e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26550e75 ">To add or edit opportunity products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26550e75 ">
              <p>Edit on opportunities</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read on products and price books</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Navigate to the opportunity that you want to edit.
2. In the Products related list, select **Add Products**, or select **Edit** next to a product in the list. If you’re adding the first product, choose a price book for the opportunity.
3. Find the products you want to add to this opportunity.
    1. In Lightning Experience, enter keywords in the search bar. Then open the Quick Filter panel by clicking ![Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/resources-global/_corporate/images/icon_filterList.png). Filter by product fields and click **Apply**, and then click **Next**.
        
        You can filter only by product fields that your Salesforce admin has included in the layout.
    2. In Salesforce Classic, enter keywords in the search bar. Then add filters. Click **Search**.
        
        You can filter by all standard and custom fields on products and price books.
4. In the Quantity field, enter the number of products at this price.
5. Enter the sales price for the product. The sales price defaults to the list price specified in the price book related to the opportunity.
6. If the product has a discount, type the discount as a number with or without the percent sign (%) in the Discount field. If the Discount field isn’t available, check with your Salesforce admin.
7. Save your changes.
8. To determine the order of products on an opportunity, in the Products related list, select **Sort Products**. Drag products into the order you want and save. If an opportunity and a quote are linked and the sort order of either record is changed, the sort order is updated during syncing.

#### See Also

- [Things to Know About Adding Products to Opportunities](https://help.salesforce.com/s/articleView?id=sales.products_considerations_for_adding_to_opportunities.htm&release=264.0.0&type=5 "Review considerations for adding products to opportunities.")
- [Sync Quotes and Opportunities](https://help.salesforce.com/s/articleView?id=sales.quotes_synch.htm&release=264.0.0&type=5 "Link a quote to the opportunity that it was created from. That way, updates to one record are always reflected in the other.")