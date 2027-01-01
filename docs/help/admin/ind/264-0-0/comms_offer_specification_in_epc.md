---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02256736b1bcac123f592b4d68f4cc3962dd73307777bdf8fc17c5a0c352cc33
title: Product and Offer Specification in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_offer_specification_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_offer_specification_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af497e650173f5985fae02b915b998ad3050ccbbf0dbc591e70e084ba327578e
description: With the Summer '21 release, product specifications and offerings are separate, but offers can inherit characteristics from product specifications. You can manage and configure an offer independently of a product specification. The offer specifications feature is available only with Product Designer in Communications Cloud.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product and Offer Specification in EPC

With the Summer '21 release, product specifications and offerings are separate, but offers can inherit characteristics from product specifications. You can manage and configure an offer independently of a product specification. The offer specifications feature is available only with Product Designer in Communications Cloud.

Aligning with the TM Forum Frameworx, the Enterprise Product Catalog decouples offerings from product specifications. A product offering sells, or realizes, a product specification. A product specification can have one or more associated offers. A product specification represents a product available to customers, but it has no pricing information and is not sold to customers. A specification is realized as an offer, which has pricing and is sold to clients.

Previously, offers did not inherit characteristics from product specifications, and the two could be used interchangeably, such as product specifications defined as child products of an offer.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

If you're using Digital Commerce APIs, you can enable versioning in Spring '22 or later. Digital Commerce doesn't support versioning in Winter '22 and earlier.

Offers and product specifications can be simple or bundled. These settings define valid relationships for offers and specifications:

- Whether an offer or specification has child offers or specifications
- Whether an offer can be associated with a product specification

An offer can sell a bundled, or composite, product specification, which includes the parent product specification and its child specifications.

For backward compatibility, offers and product specifications can also be null — neither simple or bundled. The null option allows existing product specifications and offers to continue to work in your product catalog.

A benefit of this model is that you can create a layout definition for object types (with sections, attributes, and fields) that you don’t have to modify product specifications for specific versions of products. Instead, you can define a more specific layout in a product specification that is common across specific offers. You can customize the offer's layout if needed.

![How an offer inherits layout from a product specification, which inherits the layout from an object type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/offer_specification_object_inherited_layout.png)

The following conditions determine the offer's layout:

- If an offer is associated with an object type (not a product specification), it inherits the object type’s layout.
- If an offer is not associated with an object type or a product specification, it inherits the Product2 Object layout.
- If a product specification is not based on an object type, it inherits the Product2 Object layout.
- If an offer is associated with a product specification, it inherits the layout of the associated product specification.

When designing your product catalog, consider these guidelines for when to use offers, object types, or product specifications.

- Object types are classifications defined by the line of business. They are useful as internal classifications of products.
- Object types are not used by order capture, only by EPC.
- Product specifications have cardinalities, but object types do not.
- Offerings typically have prices and can be added to Industries Cart because those are sold to clients. Product specifications are typically not sold.

- **[Product Specifications and Characteristics for Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_product_specifications_and_characteristics_for_product_designer.htm&release=264.0.0&type=5)**  
    A product specification is a fundamental entity for which you define parameters (attributes or fields), such as bundling, pricing rules, fulfillment rules, and compatibility rules.
- **[Create Offerings in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_offerings_in_the_product_designer.htm&release=264.0.0&type=5)**  
    After you define product specifications, you can associate them with prices, promotions, and context rules to create offers or commercial products that customers can purchase.
- **[Checking Configurations for Offers and Specifications](https://help.salesforce.com/s/articleView?id=ind.comms_checking_configurations_for_offers_and_specifications.htm&release=264.0.0&type=5)**  
    You can check that your commercial products are correctly configured for the **Specification Type** value. Use these reports to identify mismatched bundled products or products with no specification type.
- **[Resolving Conflicts for Attribute Assignments](https://help.salesforce.com/s/articleView?id=ind.comms_resolving_conflicts_for_attribute_assignments.htm&release=264.0.0&type=5)**  
    Conflicts can occur when attributes are copied across objects. A precedence order determines which attributes are discarded or recreated: _Object Type > Product Spec > Product Offer_.