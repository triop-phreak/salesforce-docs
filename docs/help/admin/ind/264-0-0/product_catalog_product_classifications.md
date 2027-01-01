---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06a2a14eef53cf180aad6c872abb345645b02bfe19a2b93fe1f3ca50654c05c2
title: Create Product Templates Using Product Classifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_product_classifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_classifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d6f8744803b2bf9a9b5520a01f596057d5aaccaf23c16dacf6ed267d668d053
description: Product classifications are templates that organize your product catalog and streamline product creation. Define attributes once, and let subclassifications automatically inherit them, while still allowing you to manually override attributes as needed. Product classifications help you maintain data consistency and reduce repetitive manual tasks, allowing you to quickly define and launch products with shared characteristics.
products:
  - Revenue Cloud
release: "264"
---
# Create Product Templates Using Product Classifications

Product classifications are templates that organize your product catalog and streamline product creation. Define attributes once, and let subclassifications automatically inherit them, while still allowing you to manually override attributes as needed. Product classifications help you maintain data consistency and reduce repetitive manual tasks, allowing you to quickly define and launch products with shared characteristics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Product classifications are attribute templates that you can reuse to quickly define and create products that share similar attributes. These classifications are required to assign attributes to products. Configure and override the inherited attributes for each product if necessary. You can also define and manage attribute properties, such as whether an attribute is required, optional, visible, or hidden.

Product subclassifications helps you organize your product catalog into a hierarchy of up to three levels, where a parent can have up to five child nodes at a given level. Subclassifications automatically inherit all attributes from their parent classification, while still allowing you to manually override attributes as needed. This functionality streamlines the creation and maintenance of related product classes, ensuring data consistency and reducing redundant assignments.

![Example of a product classification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_product_classification.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Autz, an automobile company that sells cars and uses product classifications to manage its catalog. Instead of creating each car model from scratch, Autz establishes a parent classification called Cars that includes common attributes like Engine and Wheels.

To handle specific vehicle types, Autz then creates subclassifications under the Cars parent, such as Sedan and SUV.

The Sedan subclassification automatically inherits the Engine and Wheels attributes from its parent. Autz can also add a unique attribute like Music System to it. When a new product, like Sedan-X, is associated with this subclassification, it receives all the attributes: Engine, Wheels, and Music System.

Similarly, the SUV subclassification also inherits the Engine and Wheels attributes from the parent. Autz can add a unique attribute like 4 Wheel Drive to it. When a new product, like SUV-Y, is associated with this subclassification, it receives all the attributes: Engine, Wheels, and 4 Wheel Drive.

This tiered system streamlines the product creation process. It ensures that common attributes are automatically applied, saving time and ensuring consistency across all car models.

- **[Create a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_classification.htm&release=264.0.0&type=5)**  
    A product classification is a template that you use to create products with similar characteristics. Product classifications are the primary tool for assigning attributes to products.
- **[Create a Product Subclassification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_subclassification.htm&release=264.0.0&type=5)**  
    Create and manage product classification hierarchies up to three levels deep to enhance the product catalog’s structure. Subclassifications automatically inherit attributes from their parent, simplifying attribute management and reducing redundant work.
- **[Assign Attributes to a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_attributes_to_a_product_classification.htm&release=264.0.0&type=5)**  
    After you create a Product Classification, assign attributes to it. You can assign individual attributes to a product classification or a collection of attributes through attribute categories.
- **[Include or Exclude Picklist Values in a Product Classification Attribute](https://help.salesforce.com/s/articleView?id=ind.product_catalog_include_or_exclude_picklist_values_in_a_product_classification_attribute.htm&release=264.0.0&type=5)**  
    For product classification attributes of the data type picklist, all the picklist values are included by default. To exclude specific picklist values and ensure they’re unavailable to products at run time, use Include or Exclude Picklist Values. Use the same functionality to include picklist values when your requirements change.
- **[Explore Product Classification with an Example](https://help.salesforce.com/s/articleView?id=ind.product_catalog_end_to_end_product_classification_example.htm&release=264.0.0&type=5)**  
    Streamline the creation of a car product template by engineering a product classification hierarchy. Create a parent classification to automatically share attributes with child subclassifications, and curate valid options for specific models to reduce data entry errors.