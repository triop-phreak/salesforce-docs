---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5036ea9909c34b65b0d9ec46f030dfc273d7a5bd8ff27cdd235fb01ecb8e2d34
title: Create Bundled Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_bundled_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_bundled_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b68ba2f8524f905eceff51bd1ee61edb9864fdee5ec2fe9c11bd747c30193db
description: Bundled products are a group of products that are sold together as one unit. You can create static or configurable bundled products.
products:
  - Revenue Cloud
release: "264"
---
# Create Bundled Products

Bundled products are a group of products that are sold together as one unit. You can create static or configurable bundled products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194025e62">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194025e62 ">To create products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194025e62 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194025e62 ">To use the Structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194025e62 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

For static products, you can’t add or remove child products, alter product quantities, or configure product attributes at run time. For configurable products, you can add or remove child products, alter product quantities, and configure product attributes at run time.

To create a bundled product, follow these instructions:

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the product list view page, click **New**.
3. Select a record type. The record type options appear only if your product designer has set up product specification types and product specification record types. The specification type field in the product takes the value of the product specification type associated with the record type.
4. In the New Product window, specify the following values:
    1. Enter a name and description for the product.
    2. Select **Bundle** under Product Type. This is what makes the product a bundled product.
    3. To make the product available for purchase, select **Active**.
    4. To create a configurable product bundle, select **Allowed** under Configure During Sale.
    5. To create a static product bundle, select **Not Allowed**.
    6. To add a unit of measure, select a unit of measure.
    7. If you can sell this product only when it's combined with other products, select **Sell only with other products**.
    8. To assign product attributes, select a product classification using the **Based On** field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note You can select only an active product classification.
    9. In the Display URL field, enter a URL that leads to a product image linked to an external data source. The product image appears on the product list and product details page.
    10. Select **Is Assetizable** if the product instance must persist and become a customer asset after the customer purchases it. The default value is true.
        
        The value of Is Assetizable on the root product of a product bundle applies to all child products in the bundle. For example, if Is Assetizable is selected on the root product, then every child product in the bundle is assetizable irrespective of the Is Assetizable value on the child product.
    11. Select the date and time when the product becomes available for sale under **Availability Date**.
    12. Select a date and time after which the product can’t be sold under **End Of Life Date**.
    13. Select a date and time after which a product isn’t supported, ordered, or maintained under **Discontinued Date**.
    14. Select a decomposition scope that determines the number of instances of fulfillment order line items to generate for the product when the order is submitted.
    15. If you want the quantity of the fulfillment order line items to always be one, select **Always One** under Fulfillment Quantity Calculation Method. If you want the quantity of fulfillment order line items to be aggregated from the source line items, select **Aggregate** under Fulfillment Quantity Calculation Method.
    16. If needed, select a type of usage model for a product or service. Anchor is the main subscription product or service. Pack is the add-on product or service that grants additional usage resources for consumption.
5. Save your changes.

After you create a product, you can assign it to catalog categories and subcategories. You can also configure product attributes. You can also add components to the bundle structure.

- **[Create a Bundled Product Structure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_creation_of_a_bundled_product_structure.htm&release=264.0.0&type=5)**  
    After you create a bundled product (static or configurable), use the Structure tab in the bundled product to add child components such as groups, products, and product classifications.
- **[Override Product Component Attributes in Bundles](https://help.salesforce.com/s/articleView?id=ind.product_catalog_override_product_component_attributes_in_bundles.htm&release=264.0.0&type=5)**  
    You can override the attributes of product components in the context of the product bundle.
- **[Include or Exclude Picklist Values in Overridden Product Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_include_or_exclude_picklist_values_in_overridden_product_attributes.htm&release=264.0.0&type=5)**  
    Override product attributes to create the override in the context of a product bundle. To include or exclude specific picklist values for overridden product attributes of the data type picklist, use Include or Exclude Picklist Values. The included picklist values are available at run time while excluded picklist values are unavailable at run time.
- **[Define Quantity Limits for Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_local_cardinality_and_group_cardinality.htm&release=264.0.0&type=5)**  
    For bundled products businesses can limit, or require, the quantity of items purchased. For example, an airline that offers up to two companion fares for each frequent flyer customer. In Product Catalog Management, use local and group cardinality to create these quantity limitation rules.
- **[Exclude Bundle Components From Product Selection at Run Time](https://help.salesforce.com/s/articleView?id=ind.product_catalog_exclude_bundle_components.htm&release=264.0.0&type=5)**  
    To make certain products, groups, or classifications unavailable for selection at run time, you can exclude them from the product bundle. This exclusion doesn’t delete the product, it only hides the product from the user at run time. Exclusions are in the context of the root product bundle that you’re in.
- **[Manage Validations for Product Bundles](https://help.salesforce.com/s/articleView?id=ind.product_catalog_bundled_product_validations.htm&release=264.0.0&type=5)**  
    As product bundles grow over time, tracking the number of components and ensuring that every component meets the cardinality and structural requirements can become challenging. Validate Product Definition runs on-demand checks against your entire bundled product to ensure compliance. The validations also suggest corrective actions to help maintain the integrity and accuracy of your product configurations.
- **[Convert Static and Configurable Product Bundles](https://help.salesforce.com/s/articleView?id=ind.product_catalog_conversion_of_bundle_products.htm&release=264.0.0&type=5)**  
    Change a static bundled product to a configurable bundled product when you want to configure the product bundle during run time. You can also change a configurable bundled product to a static bundled product when you don’t want users to configure the product bundle during run time.
- **[Manage and View Constraints for a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_manage_and_view_constraints_for_a_product.htm&release=264.0.0&type=5)**  
    Maintain a unified user experience for product definitions and constraint rules. Manage, view, and activate all constraints associated with a product from a single location.

#### See Also

- [Creation Of a Bundled Product Structure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_creation_of_a_bundled_product_structure.htm&release=264.0.0&type=5 "After you create a bundled product (static or configurable), use the Structure tab in the bundled product to add child components such as groups, products, and product classifications.")
- [Assign Products to Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&release=264.0.0&type=5 "Organize products by assigning them to catalog categories and subcategories. You must create your product records first before assigning products to catalogs or categories.")
- [Configure Product Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_product_attributes.htm&release=264.0.0&type=5 "Products that are based on a product classification inherit all the attributes from the product classification. You can configure the inherited attributes to make them product-specific. You can override the configured and inherited attributes in the context of a product bundle.")
- [Preview the Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_preview_the_product_configurator.htm&type=5&language=en_US)