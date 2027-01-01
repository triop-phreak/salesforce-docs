---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3150d0bd3eced67bb70b281ed3bf1f2cf1de693c95e82c8951000b110bbe1ecc
title: Create a Catalog for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products_create_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_create_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32924f776d26868aede47ba53bf094cb8f2d3c186f2ab61cffe09bf2a4b24f40
description: A catalog is a collection of the products that you sell, organized into categories for easier findability. You must create a catalog before you create catalog categories and assign products to them. Use Product Catalog Management to create and manage your catalogs.
products:
  - Financial Services
release: "264"
---
# Create a Catalog for Digital Origination for Lending

A catalog is a collection of the products that you sell, organized into categories for easier findability. You must create a catalog before you create catalog categories and assign products to them. Use Product Catalog Management to create and manage your catalogs.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131527e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131527e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131527e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131527e69 ">To set up Product Catalog Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131527e69 ">Product Catalog Management Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131527e69 ">To view Product Catalog Management features and objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131527e69 ">Product Catalog Management Viewer</td>

          </tr>
        </tbody>
      </table>

In this example, create a catalog to store your lending products, such as personal loans, auto loans, and home loans. To learn more about catalogs, see [Catalogs](https://help.salesforce.com/s/articleView?id=ind.product_catalog_catalogs.htm&language=en_US).

1. From the App Launcher select **Product Catalog Management**, and then click **Catalogs**.
2. From the catalogs list view page, click **New**.
3. In the New Catalog window, enter the details:
    1. Enter a name and description for the catalog.
    2. Enter a unique catalog code.
    3. Select an effective start and end date.
        
        The effective start date is the date and time when the catalog becomes available to users. The effective end date is the date and time after which the catalog is no longer available to users.
    4. Select the type of catalog: Sales. A Sales catalog is a catalog for products, while a Service Process is a catalog for a suite of services.
4. Save your changes.

#### See Also

- [_Salesforce Help_: Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&type=5&language=en_US)