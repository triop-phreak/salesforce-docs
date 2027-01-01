---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 882757f44c4d56ea45aa4290b11a4cbe1503298705a9320154c4a6537eedd0e5
title: Create Catalog Categories and Subcategories for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 387fed2c2c39807e7774ebbbca6654ccc5ff06f4fed88b8b5d4e113a1ac1efba
description: To organize and group products in your catalog, create catalog categories and catalog subcategories. You can assign products to more than one catalog category and subcategory. The Categories tab shows a hierarchical view of categories that can be expanded or collapsed to display or hide the catalog subcategories.
products:
  - Financial Services
release: "264"
---
# Create Catalog Categories and Subcategories for Digital Origination for Lending

To organize and group products in your catalog, create catalog categories and catalog subcategories. You can assign products to more than one catalog category and subcategory. The Categories tab shows a hierarchical view of categories that can be expanded or collapsed to display or hide the catalog subcategories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81550e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81550e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81550e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81550e69 ">To set up Product Catalog Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81550e69 ">Product Catalog Management Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81550e69 ">To view Product Catalog Management features and objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81550e69 ">Product Catalog Management Viewer</td>

          </tr>
        </tbody>
      </table>

Organize the catalog you created into categories that help applicants find the right product. For example, create a Personal Loans category within your Digital Lending catalog.

1. From the App Launcher select **Product Catalog Management**, and then click **Catalogs**.
2. From the catalogs list view page, click the catalog that you created in Create a Catalog for Digital Lending.
3. Click **Categories**.
4. Click **Create Category**.
5. In the New Catalog window, enter the details:
    1. Enter a name and description for the catalog category.
    2. The Catalog field is auto-populated with the catalog name.
    3. Select a parent category for the catalog category. If the category you’re creating is the first category in the hierarchy, leave the parent category field blank.
    4. Enter the sort order of the category in the hierarchy. The sort order determines the order in which the categories are shown to users as part of the purchase flow.
    5. Enter a category code.
6. Save your changes.

#### See Also

- [_Salesforce Help_: Create Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_catalog_categories_and_subcategories.htm&type=5&language=en_US)