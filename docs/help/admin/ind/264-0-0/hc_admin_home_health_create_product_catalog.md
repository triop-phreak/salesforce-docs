---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4eae350f14ac43cd5863a851ce30947821bba3d7691584f7ec060aea1f964ef0
title: Set Up Catalogs, Categories, and Products for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_product_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_product_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3e8471ffd694a3ac3aeb2b4a85e1a4622dd391d895962f25efd2d5f44fbc5a9
description: Set up Product Catalog Management and create a diverse portfolio of catalogs, categories, and products for home healthcare. Streamline product setup and reduce redundancy by using attributes and classifications when you configure products.
products:
  - Health
release: "264"
---
# Set Up Catalogs, Categories, and Products for Home Health

Set up Product Catalog Management and create a diverse portfolio of catalogs, categories, and products for home healthcare. Streamline product setup and reduce redundancy by using attributes and classifications when you configure products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201186e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201186e61 ">To create catalogs, categories, and products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201186e61 ">
              <p>Manage Product Catalog</p>
              <p>or</p>
              <p style="margin-bottom:0;">Manage Home Health</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's some high-level information to help you get started with the setup.

- Products are benefits, items, and services that patients can avail during their home healthcare visits.
- Categories organize and group products in your catalog. You can assign products to more than one category and subcategory. Product discoverability increases manifold when you assign products to the right categories and subcategories.
- Catalogs are a collection of products that are organized into categories for easier discoverability. You must create a catalog before you create categories and assign products to the categories.

1. [Set up Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_product_catalog_management.htm&type=5&language=en_US) for Home Health.
2. [Create catalogs](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_catalog.htm&type=5&language=en_US) for home healthcare products and services.
3. [Create categories and subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_catalog_categories_and_subcategories.htm&type=5&language=en_US) for each catalog.
4. [Create products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&type=5&language=en_US) by selecting the appropriate record type.
    - Home Health Product: To create a product representing the home healthcare benefits availed by patients.
    - Home Health Service: To create a product representing the home healthcare services availed by patients.
    - Home Health Inventory: To create a product representing inventory items used in patient home healthcare.
    - Home Health Travel: To create a product representing the travel involved in patient home healthcare visits.
5. [Assign products to catalog categories and subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&type=5&language=en_US).
6. [Set up a price book and price book entry for products](https://help.salesforce.com/s/articleView?id=ind.pricing_create_standard_price_book.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)
- [_Salesforce Help_: Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&type=5&language=en_US)