---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9a7a0aad7f52bd0b78cd2485eb60cf775460dabca56b3484db81a993ea2dc5f
title: Add Components to a Configurable Product Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_add_components_to_a_configurable_product_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_add_components_to_a_configurable_product_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 035afc5511999019c6492010c4cd780d63bdbf3e6544977b9b2663f97af26259
description: You can add multiple groups, multiple product components, or one product classification component under a product group in configurable bundles.
products:
  - Revenue Cloud
release: "264"
---
# Add Components to a Configurable Product Bundle

You can add multiple groups, multiple product components, or one product classification component under a product group in configurable bundles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89515e59">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89515e59 ">To add components to the product bundle:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89515e59 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89515e59 ">To use the Structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89515e59 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

- Groups are mandatory components in a configurable product bundle. Child components must be added only under Groups and not directly under the root product.
- Product groups are structured hierarchically, where a root group acts as the parent and can contain multiple child groups. While a root group can include multiple child product groups, multiple product components, or a single product classification, this hierarchy is limited to two levels; child groups can’t contain further nested groups, and these elements can’t be mixed at the same level within a child group. For example, a child group can’t contain both product components and a product classification. A product classification can only be added once per group.
- When you delete a group, all components under the group, such as products and product classifications, are deleted.
- You can add simple and bundled products of type static or configurable as child components of a configurable bundle.
- When adding a child component with a defined unit of measure to a configurable product bundle, the Quantity, Min Quantity, and Max Quantity fields automatically inherit the scaling and rounding method of the child component.

To dynamically add all products based on a product classification to a product bundle, add a product classification component under the group. Product Catalog Management dynamically makes all products based on the classification available at the time of selection at run time. We refer to adding a product classification component to a product bundle as Dynamic Options.

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the product list view page, click the bundled product.
3. Navigate to the Structure tab.
4. To add a group, click ![The plus icon under a group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_plus_icon.png)under the root product or the parent group, and select **Product Group**.
    
    You can add a group under a parent group only when the parent group doesn’t have a product classification component or product components. Product groups are mandatory in a configurable bundle hierarchy.
5. Specify these details:
    
    ![Add product group under a root product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_add_group.png)
    
    1. Enter a group name and description.
        
        Parent Group is the group under which you add a child group. If you’re adding the group under the root product, leave the Parent Group field blank.
    2. Enter the minimum and maximum number of product components that users can select in the run time.
    3. Save your changes.
6. To add product components under a group, click ![The add icon under a group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_plus_icon.png) under a group, select **Product**, and specify these details:
    1. Select one or more products, and click **Next**.
    2. If necessary, change the default product quantity.
        
        Bundle to Bundle Component Relationship is the default Product Relationship Type for product components
        
        ![The available fields when you add a product under a group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_add_products.png)
    3. To make the component a required component in the bundle, select **Require this component**. To add an optional component to a bundle, deselect **Require this component** .
        
        If a component is required, the Structure tab shows a solid line between the parent component and child component. If the component is optional, the Structure tab shows a dotted line between the parent component and the child component.
    4. To include a component in the bundle by default, select **Include component by default**.
    5. To allow users to change product quantities during run time, select **Allow quantity changes**.
        
        If Allow Quantity Changes is deselected, you can’t enter a minimum quantity and maximum quantity.
    6. Enter the minimum number of product components that users can select in the bundle at run time under Min Quantity.
    7. Enter the maximum number of product components that users can select in the bundle at run time under Max Quantity.
7. To add a product classification under the group, click ![The add icon under a group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_plus_icon.png) under a group, select **Product Classification**, and specify these details:
    1. Select a product classification, and click **Next**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note You can select only an active product classification.
    2. If necessary, change the default quantity.
        
        When you add a product classification under a group, you automatically add all the products based on the classification to the run-time cart. The number of products you can select in runtime depends on the group cardinality. The number of selected products you can add depends on the product classification cardinality. Bundle to Product Classification Component Relationship is the default Product Relationship Type for product classification components.
    3. Ensure that Require this component and Include component by default are deselected for the product classification component.
    4. To allow users to change product quantities during run time, select **Allow quantity changes**.
        
        If you don’t select Allow Quantity Changes, you can’t enter a minimum and maximum quantity.
    5. Under Min Quantity, enter the minimum number of product components that users can select in the bundle at run time .
    6. Under Max Quantity, enter the maximum number of product components that users can select in the bundle at run time .
8. Save your changes.

In addition to adding components and building the bundle hierarchy, you can also override attributes, define local product cardinality, define group cardinality, and edit product relationships. After you create a product, you can optionally assign the product to catalog categories and subcategories.

#### See Also

- [Local Cardinality and Group Cardinality](https://help.salesforce.com/s/articleView?id=ind.product_catalog_local_cardinality_and_group_cardinality.htm&release=264.0.0&type=5 "For bundled products businesses can limit, or require, the quantity of items purchased. For example, an airline that offers up to two companion fares for each frequent flyer customer. In Product Catalog Management, use local and group cardinality to create these quantity limitation rules.")
- [Product Relationships](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_relationships.htm&release=264.0.0&type=5 "Bundle products consist of components such as groups, products, and product classifications. These components are related to each other through product relationships.")
- [Override Product Component Attributes In Bundles](https://help.salesforce.com/s/articleView?id=ind.product_catalog_override_product_component_attributes_in_bundles.htm&release=264.0.0&type=5 "You can override the attributes of product components in the context of the product bundle.")
- [Assign Products to Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&release=264.0.0&type=5 "Organize products by assigning them to catalog categories and subcategories. You must create your product records first before assigning products to catalogs or categories.")