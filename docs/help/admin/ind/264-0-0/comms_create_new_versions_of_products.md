---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a2b7c97fdd4630d8d6c05ed0c363a1ca97c57c235ea234bfb1e30f364e57fff
title: Create New Versions of Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_new_versions_of_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87e98c079a6935d688d764bcf31d7121933917d5a43ab7ed60eb1fcca45a23b2
description: As a product administrator, you can create a version of a product offer in a workspace in draft mode and modify the product offer until you release it. If you need to change a released version of a product offer, create a new version and apply your changes to it.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create New Versions of Products

As a product administrator, you can create a version of a product offer in a workspace in draft mode and modify the product offer until you release it. If you need to change a released version of a product offer, create a new version and apply your changes to it.

Some common reasons for creating new versions are adding or deleting attributes, child products, and rule assignments or modifying the product specification or object type or product family associated with a product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Versioning is supported for commercial products only. Technical products do not have versions. If you're using Digital Commerce APIs, you can enable versioning in Spring '22 or later.

1. In Vlocity Product Designer, select **Products** from the menu, and click a product.
    
    ![New Version button for products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_version_new_product_ver.png)
2. From the opened product, click **New Version**.
    
    The New Version dialog opens.
3. Enter a version label for the new version, such as Internet Offer Version 2.0.
4. Select the **Version Start Date** and **Version End Date** for the new version.
    
    The dates for different versions of a specification can’t overlap. See [Product Versioning Start and End Dates](https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_start_and_end_dates.htm&release=264.0.0&type=5 "A product version’s Versioning Start Date Time and Versioning Start End Time fields are key for runtime use. The version of a product is picked during runtime, and the available version is derived from these fields.").
5. Click **Save**.
    
    A new version is created with **Lifecycle Status** of Draft.
    
    For details on which associated objects are cloned or reused, see [Versioning and EPC Entities](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_and_epc_entities.htm&release=264.0.0&type=5 "When you create a version of an object, commercial product, or picklist, the related entities for each are either automatically cloned or reused across the versions.").
6. Modify the new version as needed.
    
    See [Create Product Specifications in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_product_specifications_in_the_product_designer.htm&release=264.0.0&type=5 "A Product specification is a record in the product object. Create product specifications from your object types. Product specifications inherit all fields, attributes, and layouts defined for the associated object type.") and [Create Offerings in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_offerings_in_the_product_designer.htm&release=264.0.0&type=5 "After you define product specifications, you can associate them with prices, promotions, and context rules to create offers or commercial products that customers can purchase.").

When a new version is created, a new global key is generated for the new product. The global group key is cloned from the versioned product. You then see two products with the same fields and values in the General Properties section. The two products also have these same configurations:

- Structure, with the same Parent-Child Items (PCIs) and the same attribute assignments, such as Download Speed, Capacity
- Prices on the Pricing tab
- Attribute assignments

You can delete an unreleased version of a product offer.

- **[Create New Versions of Child Products](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_child_products.htm&release=264.0.0&type=5)**  
    As with a root level (parent) product, a child product can have its own lifecycle and any number of versions. A new version of a child product is listed in the product structure. Creating a new version of a child product does not create a new version of the parent.