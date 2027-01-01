---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eca8fab99313d853609130ff1fe0a44d274aa7ef4d8d9fc8ee6767e49bacd41a
title: Create Product Specification Type and Product Specification Record Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_product_specification_type_and_product_specification_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_product_specification_type_and_product_specification_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aeb3b54c9b6e67987e7ba4d5c308c77225681f8cd9879fdabb16a7d510ad168e
description: Ensure that your products have the terminology that’s unique to your industry. Use Product Catalog Management to define a specification type for the products that are specific to your industry and create corresponding product record types.
products:
  - Revenue Cloud
release: "264"
---
# Create Product Specification Type and Product Specification Record Type

Ensure that your products have the terminology that’s unique to your industry. Use Product Catalog Management to define a specification type for the products that are specific to your industry and create corresponding product record types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84541e65">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84541e65 ">To create product specification type and product specification
              record type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84541e65 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Only Salesforce Admins can set up Specification Types.

See:

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US)
- [Create Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&language=en_US)

While you can use the specification types that are shipped out-of-the-box for your industry, you can also create custom product specification types. Additionally, you can use APIs to query products by product specification type.

Product specification types and product specification record types are optional configurations. You can create them while you set up Product Catalog Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Products with a Commercial Product Specification Type, or with a null Product Specification Type, can be viewed in the Product Discovery flow.

1. Perform these steps only if you aren’t using an out-of-the-box specification type that your industry license provides.
    1. From Setup, in the Quick Find box, enter Product Specification Type, and then select **Product Specification Type**.
    2. Click **New Product Specification Type**.
    3. Enter a name, description, and label for the product specification type and save your work.
        
        ![Create a Product Specification Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_product_specification_type.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note You can translate the values of the label and description fields in the Product Specification Type Object.
2. From Setup, in the Quick Find box, search for Product Specification Record Type, and then click **Product Specification Record Type**.
3. Click **New Product Specification Record Type**.
4. Enter these details:
    1. Enter a name and a label for the product specification record type.
    2. Select the Product Specification Type that this record type is associated with.
        
        Select **None** for products that don’t have a specification type.
        
        ![Create a product specification record type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_product_spec_record_type.png)
    3. Select a Record Type. If you haven’t created any record types on the Product object, see [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US).
        
        Ensure that the Record Type, Product Specification Type, and the Name are unique. You can associate only one product specification record type with a record type.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note You can’t delete a product specification type that’s related to a record type on the product object.
    4. Select **Is Commercial** when your product specification is commercial type. Keep **Is Commercial** deselected when the product specification is non-commercial type. When you create a product and select an associated record type, the correct specification type is updated on the product record.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note You can’t update the IsCommercial field after creating the product specification record type.
5. Save your changes.

#### See Also

- [Translate Metadata Labels](https://help.salesforce.com/s/articleView?id=platform.entering_translated_terms.htm&type=5&language=en_US)
- [Create Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&release=264.0.0&type=5 "Learn how to create simple products for your product catalog. Simple products are products that aren't bundled with other products. You can create static or configurable simple products.")
- [Create Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_bundled_products.htm&release=264.0.0&type=5 "Bundled products are a group of products that are sold together as one unit. You can create static or configurable bundled products.")
- Create Bundled Products