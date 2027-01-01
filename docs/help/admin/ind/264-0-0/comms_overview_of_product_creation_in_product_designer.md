---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ddbafa83dfc6eb92fa30e0cdaa810fbc68c5abe9897e2e63c86abb5ba78424b
title: Plan Your Product Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_overview_of_product_creation_in_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_overview_of_product_creation_in_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ee20155a77f8475bf9f6c6485b2395ab693c31c17e008784c74cd3a44bbe99b
description: With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Plan Your Product Catalog

With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.

Before You Begin

- You must have at least one price book. You can create one generic price book and have multiple price lists that point to the same price book.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note This information is for the Product Designer. For the Product Console, see [Create Products in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_products_in_the_product_console.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You must also use Product Console to update an older product that has layout facets other than General Properties. See [Upgrade Existing Object Types for use in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_manage_existing_object_types_in_product_designer.htm&release=264.0.0&type=5 "If an existing product created in Vlocity Product Console uses facets other than General Properties, you must manually modify the associated object type layout definition to make the product compatible with Vlocity Product Designer.").

You must create attributes to capture specifics about the product that needs to be tracked. Some attributes are options that might affect the product's price, such as storage capacity, while others might customize an offering for a customer, such as the iPhone color. For attributes with specific options, like storage and color, you need to create picklists so that a customer can select the option from a list.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

iPhone Offering Example

Before creating an iPhone 11 offering, you need to create more generic objects that have common options and traits. For example, you can create a smartphone object with common attributes, such as model number, bandwidth, operating system, storage, and dimensions. When you create an iPhone or a Samsung phone based on the smartphone object, they inherit those attributes. You don't have to create them for each phone maker and model. You can set the attributes for each phone offering. For example, for the iPhone 11, you might have a picklist for the colors specific to that phone and another picklist of colors specific to the Samsung S10.

In the Pricing Designer (or Product Console), create the pricing elements — price lists, pricing plans, time plans and policies, promotions, and discounts.

In Product Designer, create product bundles, or a set of products that are sold together.

For example, you could create a new account bundle of the iPhone 11, Apple Watch Series 5, and a mobile data plan.

Then, in Product Designer, you can set the pricing, promotions, and discounts for standalone and bundled offerings.

For instance, by itself, an iPhone 11 is priced at $699. In a new account bundle, the iPhone 11 has a $50 discount.

To create a product, you need to have picklists, attributes, object types, and product specifications. You can then create or update a product bundle, and set the pricing for the new product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Complete the following tasks in the specified order.

**Product Creation Workflow**

![A workflow of the tasks to create products in the Product Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_process_flow_with_product_designer.png)

1. In the Product Designer, create the attributes, object types, and specifications needed to define an offering.
    1. [Create picklists](https://help.salesforce.com/s/articleView?id=ind.comms_create_picklists_and_picklist_items_in_the_product_designer.htm&release=264.0.0&type=5 "A picklist is an ordered list of values that customers can choose from when buying a product. If an attribute includes predefined values, a picklist represents all available values for that attribute. You can reuse picklists across attributes assigned at the object type level or the product level.").
    2. [Create attribute categories](https://help.salesforce.com/s/articleView?id=ind.comms_create_attribute_categories_in_the_product_designer.htm&release=264.0.0&type=5 "Use attribute categories to group product attributes. They also appear as headings at runtime in Industries Cart’s Filter and Configuration windows.").
    3. [Create attributes](https://help.salesforce.com/s/articleView?id=ind.comms_define_attributes_in_the_product_designer.htm&release=264.0.0&type=5 "A product attribute is a characteristic that defines a particular product and affects a consumer's purchase decisions. Attributes can include product characteristics such as make, color, bandwidth, and storage.").
    4. [Create New Versions of Object Types](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_object_types.htm&release=264.0.0&type=5 "Use Product Designer to track changes to object types. For example, you can track changes whenever you add a new Attribute Assignment to an ObjectType or make an existing AttributeAssignment inactive. You can also add or remove Product2 fields to or from an ObjectType.").
    5. [Create product specifications](https://help.salesforce.com/s/articleView?id=ind.comms_create_product_specifications_in_the_product_designer.htm&release=264.0.0&type=5 "A Product specification is a record in the product object. Create product specifications from your object types. Product specifications inherit all fields, attributes, and layouts defined for the associated object type.").
    6. [Create offer specifications](https://help.salesforce.com/s/articleView?id=ind.comms_create_offerings_in_the_product_designer.htm&release=264.0.0&type=5 "After you define product specifications, you can associate them with prices, promotions, and context rules to create offers or commercial products that customers can purchase.").
2. Product Designer, pricing is auto-created or re-used while defining Pricelist entries. But you can define pricing elements in the Pricing Designer, define the pricing elements in the [Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_pricing_designer.htm&release=264.0.0&type=5 "Pricing Designer is a unified user experience to create and maintain product pricing, promotions, associated pricing rules, and related pricing metadata. To make work easier for pricing design staff, it focuses on the EPC features they need.") (or in the older Product Console).
    
    If you're using the Versioning or Offer Specification features, you must use the Pricing Designer.
    
    - Create price lists, pricing plans, pricing variables, time plans, and time policies.
    - Define promotions and discounts.
    - Associate products as promotion or discount products.
3. In Product Designer, [create product bundles](https://help.salesforce.com/s/articleView?id=ind.comms_create_product_bundles_in_the_product_designer.htm&release=264.0.0&type=5 "Creating a product bundle as an offer involves creating the structure of the bundle, including the main product and the product child items that comprise the bundle offer.").
4. [Set pricing for offers](https://help.salesforce.com/s/articleView?id=ind.comms_define_pricing_for_offers_in_the_product_designer.htm&release=264.0.0&type=5 "You can define price and cost, create promotions and offers, and apply adjustments and overrides.").
    1. Add a price.
    2. Add promotions and offers.
    3. Add a cost.