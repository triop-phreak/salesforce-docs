---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86c3ae25d49e1898cc51b0552dcba83de6e8318ed0249c02a4203c2fb46a0607
title: Create Products from the Product Hierarchy View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_search_create_edit_product_hierarchy_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_search_create_edit_product_hierarchy_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 767e64e118076a62bd4b88e76639946b8ac27a74f1c8459aab8d8ea3029b5a85
description: The Product Hierarchy view emulates the market, therapeutic area, or SKU structure of Life Sciences organizations, providing complete visibility into an organization's entire range of products. This overview is useful for all the business functions that use products in various capacities, such as Visits and Sample Management. Search for products, create products, and edit or delete products directly from the Product Hierarchy view.
products:
  - Life Sciences
release: "264"
---
# Create Products from the Product Hierarchy View

The Product Hierarchy view emulates the market, therapeutic area, or SKU structure of Life Sciences organizations, providing complete visibility into an organization's entire range of products. This overview is useful for all the business functions that use products in various capacities, such as Visits and Sample Management. Search for products, create products, and edit or delete products directly from the Product Hierarchy view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180360e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180360e66 ">To create, edit, and remove products from the hierarchy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180360e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Life Science Marketable Product represents all sellable and non-sellable (marketable) products, while Product2 represents only sellable products. Life Science Marketable Product is categorized by using various groupings, such as indications, therapeutic areas, brands, markets, and products.

In the Product Hierarchy view, you create products by using the Life Science Marketable Product object. However, make sure that you associate the Life Science Marketable Product records of type Product with a Product2 record in the Product field.

1. From the App Launcher, find and select **Admin Console**.
2. Select the **Product** tile.
3. In the left navigation pane, select **Product Hierarchy**.
4. To create a parent Life Science Marketable Product record, select **New Product**.
    1. Add a name and indicate the type.
        
        If you select type as Product, make sure to add a record in the Product field.
    2. Select **Active**.
    3. Save your changes.
5. To create a child Life Science Marketable Product record, select the parent product in the hierarchy.
    1. Click **Add Child Product**.
    2. Add the details of the Life Science Marketable Product and activate it.
    3. Save your changes.

#### See Also

- [Products and Product Types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_learn_about_products_types.htm&release=264.0.0&type=5 "Before you set up products in your org, learn about the different types of products, their hierarchy and groupings, and how they all fit together.")