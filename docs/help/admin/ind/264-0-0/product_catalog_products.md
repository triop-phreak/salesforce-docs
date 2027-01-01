---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f27ffe26d703b03996632e1ed9c28d67f839decd1d18d603e7a3641331cbfed
title: Create Products and Product Bundles in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edd753364f96e674e1d0e9b6e1bcf6a7a7bf76c9110098374f810fdd47c28a04
description: "Products are all the items and services that you sell to customers. There are two types of products: simple products and bundled products. Simple products are single-element products with no dependencies on any other products. Bundled products are a group of products that are sold together as one unit."
products:
  - Revenue Cloud
release: "264"
---
# Create Products and Product Bundles in Revenue Cloud

Products are all the items and services that you sell to customers. There are two types of products: simple products and bundled products. Simple products are single-element products with no dependencies on any other products. Bundled products are a group of products that are sold together as one unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Simple and bundled products are further classified into configurable or static products depending on whether your sales reps need to configure product options during the sales process or not.

Here are a few examples of the various types of products and product bundles:

- Static Simple Product:
    - Generic instant coffee.
    - A coffee grinder.
- Configurable Simple Product:
    - Coffee where a customer can choose medium roast or dark roast.
    - T-shirts with small, medium, and large sizes.
- Static Bundle:
    - A travel kit that contains a shampoo, conditioner, body wash, hand lotion, and a toothbrush.
    - A software support plan that includes 10 hours of technical support and two online training sessions.
- Configurable Bundle:
    - A laptop with mouse, keyboard, and monitor but also with optional extended warranty plan and wireless headphones.
    - A flatscren TV that come in various sizes, all with standard remote control and sound bar.

Use fields on the product itself to create these various product and bundle types. Refer to this table to understand how the product fields define the product and bundle type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251311e123">Product Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251311e126">Configure During Sale</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251311e129">Product</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251311e132">Child Components</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d251311e123 ">None</td>

          <td data-label="Configure During Sale" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e126 ">Not Allowed or None</td>

          <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e129 ">Static simple product</td>

          <td data-label="Child Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e132 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Configure During Sale" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e126 ">Allowed</td>

          <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e129 ">Configurable simple product</td>

          <td data-label="Child Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e132 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Product Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d251311e123 ">Bundle</td>

          <td data-label="Configure During Sale" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e126 ">Not Allowed or None</td>

          <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e129 ">Static product bundle</td>

          <td data-label="Child Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e132 ">
            <ul>
              <li>Static simple</li>

              <li>Static bundle</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configure During Sale" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e126 ">Allowed</td>

          <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e129 ">Configurable product bundle</td>

          <td data-label="Child Components" class="slds-cell-wrap" style="vertical-align:top;" headers="d251311e132 ">
            <ul>
              <li>Static simple</li>

              <li>Static bundle</li>

              <li>Configurable simple</li>

              <li>Configurable bundle</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Important Things to Note About Static Product Bundles

- You can optionally add Product Group (1) components to the static bundle hierarchy.
    
    ![Possible components of a static bundle with Group highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_static_bundle_components.png)
- If you delete a group, all components under the group, such as products and product classifications, are deleted.
- Add only static simple products or static bundled products as child components of static bundled products. You can’t add configurable simple products or configurable bundle products as child components of static bundled products.
- When you add child components to a static product bundle, make sure that the field Include component by default is selected on the child components. Also ensure that the field Allow Quantity Changes isn’t selected on the child components.
    
    ![The include component by default and Allow quantity changes fields in the specify component details window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_static_bundle_children.png)
- If your static simple product is based on a product classification, then all attributes for all components in the static bundle must have default values.
- When adding a child component with a defined unit of measure to a static product bundle, the Quantity, Min Quantity, and Max Quantity fields automatically inherit the scaling and rounding method of the child component.

## Important Things to Note About Configurable Product Bundles

- Groups are mandatory components in a configurable product bundle. Child components must be added only under Groups and not directly under the root product.
- Product groups are structured hierarchically, where a root group acts as the parent and can contain multiple child groups. While a root group can include multiple child product groups, multiple product components, or a single product classification, this hierarchy is limited to two levels; child groups can’t contain further nested groups, and these elements can’t be mixed at the same level within a child group. For example, a child group can’t contain both product components and a product classification. A product classification can only be added once per group.
- When you delete a group, all components under the group, such as products and product classifications, are deleted.
- You can add simple and bundled products of type static or configurable as child components of a configurable bundle.
- When adding a child component with a defined unit of measure to a configurable product bundle, the Quantity, Min Quantity, and Max Quantity fields automatically inherit the scaling and rounding method of the child component.

To get started creating products and product bundles, refer to these instructions:

- **[Create Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&release=264.0.0&type=5)**  
    Learn how to create simple products for your product catalog. Simple products are products that aren't bundled with other products. You can create static or configurable simple products.
- **[Configure Product Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_product_attributes.htm&release=264.0.0&type=5)**  
    Products that are based on a product classification inherit all the attributes from the product classification. You can configure the inherited attributes to make them product-specific. You can override the configured and inherited attributes in the context of a product bundle.
- **[Include or Exclude Picklist Values in a Product Attribute](https://help.salesforce.com/s/articleView?id=ind.product_catalog_include_or_exclude_picklist_values_in_a_product_attribute.htm&release=264.0.0&type=5)**  
    A product that’s based on a product classification, inherits all the product classification attributes including any included or excluded picklist values. To include or exclude specific picklist values for product attributes of the data type picklist, use Include or Exclude Picklist Values. The included picklist values are available at run time while excluded picklist values are unavailable at run time.
- **[Create Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_bundled_products.htm&release=264.0.0&type=5)**  
    Bundled products are a group of products that are sold together as one unit. You can create static or configurable bundled products.
- **[Convert Simple Product to Bundle Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_convert_simple_product_to_bundle_product.htm&release=264.0.0&type=5)**  
    Change a product’s type to a bundle to update the product definition with bundle-specific features without making duplicates.
- **[Product Description Generation in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_description_generation.htm&release=264.0.0&type=5)**  
    Use Einstein AI or Agentforce to generate detailed product descriptions that enhance product discoverability and minimize the time and manual effort spent on catalog creation.
- **[Deep Clone Products in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_deep_clone_in_product_catalog_management.htm&release=264.0.0&type=5)**  
    Create products by cloning existing products and their related information such as attributes, child components, and selling models. Use deep cloning to reduce manual effort and quickly create products that are similar to the existing products. Leverage context service capabilities to customize the deep clones of custom objects and fields that are not included in the available default context definition.
- **[Decimal Quantity Support in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_decimal_quantity_support_in_product_catalog_management.htm&release=264.0.0&type=5)**  
    Define accurate product quantities for products that support decimal values. Based on the product's unit of measure (UOM), define the number of decimal places the product supports, with specific rounding methodologies.
- **[Data Import Through CSV Files in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_data_import_by_using_csv_files.htm&release=264.0.0&type=5)**  
    Catalog admins and product designers can create records by importing CSV files into Product Catalog Management.