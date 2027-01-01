---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ba428615b1c44096f95ec000802aa27307bd70dc6d6f7e8063e82d8d6c5d510
title: Manage Dynamic Attributes in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_dynamic_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4c653f68e6fe1a9a477e4dfd815b932c192ff2c7d784eb51b25b1d92b03a92c
description: Attributes are the key characteristics or properties of products. Define your attributes, and then assign them to your products using product classifications.
products:
  - Revenue Cloud
release: "264"
---
# Manage Dynamic Attributes in Revenue Cloud

Attributes are the key characteristics or properties of products. Define your attributes, and then assign them to your products using product classifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A mobile phone product can have attributes like size, weight, storage capacity, display size, and camera specifications. A television can have a different set of characteristics like display type, connectivity, sound output, and smart TV.

When working with attributes, you can:

- Create attributes as text, number, date, datetime, checkbox, picklist, currency, and percent.
- Organize attributes into logical groups called attribute categories.
- Assign attributes to products using product classifications.
- Override an attribute assignment if you need to specify a different attribute for that product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The primary method for assigning attributes to products is through Product Classifications. To learn more, see [Create Product Templates Using Product Classifications](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_classifications.htm&release=264.0.0&type=5 "Product classifications are templates that organize your product catalog and streamline product creation. Define attributes once, and let subclassifications automatically inherit them, while still allowing you to manually override attributes as needed. Product classifications help you maintain data consistency and reduce repetitive manual tasks, allowing you to quickly define and launch products with shared characteristics.").

To get started with managing dynamic attributes, refer to these instructions:

- **[Create Product Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&release=264.0.0&type=5)**  
    Create attributes to capture the characteristics or properties of products. You can define details such as attribute name, label, data type while creating an attribute.
- **[Manage Attribute Picklists in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_picklists.htm&release=264.0.0&type=5)**  
    Picklists allow you to define multiple values for a given attribute. For example, colors for t-shirts or sizes of pants. To use picklists with your attributes, you must define your picklists first before creating the attributes.
- **[Working with Product Attribute Fields](https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_fields.htm&release=264.0.0&type=5)**  
    Learn more about the fields used in product attribute definitions. Some fields simply define an attributes, while others affect runtime when your sales reps are working with quotes and orders.
- **[Create Attribute Categories in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attribute_categories.htm&release=264.0.0&type=5)**  
    Organize product attributes into logical groups called attribute categories. Attribute categories help users easily find and use the right attributes when they create product classifications. You can assign attributes individually or through an attribute category to product classifications.
- **[Reorder Attribute Categories and Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_reorder_attribute_categories.htm&release=264.0.0&type=5)**  
    Control the order in which attribute categories and attributes appear when reps configure products. Organize attributes into a logical sequence that matches your business process instead of relying on alphabetical order.