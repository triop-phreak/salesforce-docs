---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b80f0019c5d0e7eea6aae1b8c2bae240170a8e72ee1028b3ed76a745b0138171
title: Create Simple Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_simple_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd15ed4d4f4622d90e5015f0ce9329f1889d2513e828a89463a73c8cb584d57a
description: Learn how to create simple products for your product catalog. Simple products are products that aren't bundled with other products. You can create static or configurable simple products.
products:
  - Revenue Cloud
release: "264"
---
# Create Simple Products

Learn how to create simple products for your product catalog. Simple products are products that aren't bundled with other products. You can create static or configurable simple products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24937e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24937e57 ">To create a simple product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24937e57 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

For static products, you can’t add or remove child products, alter product quantities, or configure product attributes at run time. For configurable products, you can add or remove child products, alter product quantities, and configure product attributes at run time.

To create a simple product, follow these instructions:

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the product list view page, click **New**.
3. Select a record type. The record type options appear only if your product designer has set up product specification types and product specification record types.
4. In the New Product window, specify these details:
    1. Enter a name and description for the product.
    2. Enter a product code.
    3. Select **None** under Product Type. This makes the product a simple product.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
        
        Important The Product Type field can't be changed after the record is created. If you select the wrong product type, you must create a new product with the correct type.
    4. To create a configurable simple product, select **Allowed** under Configure During Sale.
    5. To create a static simple product, select **Not Allowed** under Configure During Sale.
    6. If you can only sell this product when it's combined with other products, select **Sell only with other products**.
    7. To make the product available for purchase, select **Active**.
    8. To add a unit of measure, select a unit of measure.
    9. To assign product attributes, select a product classification using the **Based On** field.
    10. In Display URL, enter a URL that leads to a product image linked to an external data source. The product image is displayed in the runtime.
    11. If you want the product instance to persist and become a customer asset after purchase, select **Is Assetizable.** This option is selected by default.
    12. Select the date and time when the product becomes available for sale under **Availability Date**.
    13. Select a date and time after which the product can’t be sold under **Discontinued Date**.
    14. Select a date and time after which a product isn’t supported, ordered, or maintained under **End Of Life Date**.
    15. Select a decomposition scope that determines the number of instances of fulfillment order line items to generate for the product when the order is submitted.
    16. If you want the quantity of the fulfillment order line items to always be one, select **Always One** under Fulfillment Quantity Calculation Method. If you want the quantity of fulfillment order line items to be aggregated from the source line items, select **Aggregate** under Fulfillment Quantity Calculation Method.
    17. If needed, select a type of usage model for a product or service. Anchor is the main subscription product or service. Pack is the add-on product or service that grants additional usage resources for consumption. Commit is an agreement by a customer to use a minimum quantity of a product or service in a defined period.
5. Save your changes.

After you create a product, you can choose to assign it to catalog categories and subcategories. You can also configure product attributes if the product is based on a product classification.

#### See Also

- [Assign Products to Catalog Categories and Subcategories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&release=264.0.0&type=5 "Organize products by assigning them to catalog categories and subcategories. You must create your product records first before assigning products to catalogs or categories.")
- [Configure Product Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_product_attributes.htm&release=264.0.0&type=5 "Products that are based on a product classification inherit all the attributes from the product classification. You can configure the inherited attributes to make them product-specific. You can override the configured and inherited attributes in the context of a product bundle.")
- [Preview the Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_preview_the_product_configurator.htm&type=5&language=en_US)