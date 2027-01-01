---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 782eda30cdd77d46ae7a45084476d4f46c3d57ac0f9a78b7f610f639a147a191
title: Model a Product as an Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_model_a_product_as_an_attribute_230155.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_model_a_product_as_an_attribute_230155.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c583e801ccd25a08452c02d912047436f14dfe2c518160be0a0f1a6a39491714
description: To reduce the catalog size, you may be able to model a product as an attribute. This translates to an attribute that has a true or false value that symbolizes whether the customer has the product or not.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Model a Product as an Attribute

To reduce the catalog size, you may be able to model a product as an attribute. This translates to an attribute that has a true or false value that symbolizes whether the customer has the product or not.

Using attribute-based pricing, you can also influence the pricing on the product by changing the values of an attribute. For more details, refer to the Attribute-Based Pricing documentation for CPQ.

Setting the attribute value to true should have the effect of activating the product in provisioning. Conversely, setting the attribute to false should result in de-activating the product in provisioning. This behavior is easily modeled through [decomposition conditionsOrder Decomposition Conditions](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_decomposition_conditions_230259.htm&release=264.0.0&type=5 "Decomposition relationships sometimes have associated conditions. A condition rule places a condition on the decomposition relationship. Order Management initiates decomposition of an order item only if the specified condition evaluates as true. Otherwise, Order Management skips the decomposition relationship.").

As an example, a Basic Channel Pack has an attribute named TVA Sport that controls whether the customer has access to the TV Sport Application.

1. Create the RFS TVApp Sport Activation technical specification.
2. Define a decomposition relationship between Basic Channel Pack and RFS TVApp Sport Activation.
3. Set a decomposition condition on the decomposition relationship so that the decomposition starts when the TVA Sport attribute is “True”.
    
    ![A chart showing decomposition relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_model_product_attr.png)
    
    In the diagram, colors represent the following:
    
    - White background: Commercial product or offer.
    - Purple background: Virtual product.
    - Yellow background: Product class.
    - Blue background: Technical product.
    - Blue lines: Decomposition Relationships.
    - Yellow dashed lines: Parent product ID, set by the product-to-product class relationship.
    - Straight black lines: Parent-child relationship.
    - Blue text on the decomposition relationship: Decomposition condition.
    
    For related information, see [Product Class DecompositionProduct Class Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_product_class_decomposition_229747.htm&release=264.0.0&type=5 "The product catalog can define multiple products of the same type. Typically, these products require the same fulfillment in Order Management, which means that they decompose the same way.").