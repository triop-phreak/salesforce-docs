---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13a429b5a41fe1dbab4dcb1b894ed8f4c3ed42101737c2160a683ee6ee7f5e60
title: Decomposition Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_decomposition_relationships_229668.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_decomposition_relationships_229668.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 241e55d91cfb2f1ea95ad3dbfc6774a04dc1408ce1b15ada93d1d6421641ee44
description: Within the decomposition process, a decomposition relationship creates a one-to-one (1:1) relationship between a source product and a destination product. You can also create one-to-many (1:M) and many-to-one (M:1) relationships.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decomposition Relationships

Within the decomposition process, a decomposition relationship creates a one-to-one (1:1) relationship between a source product and a destination product. You can also create one-to-many (1:M) and many-to-one (M:1) relationships.

After the capture of a customer order, the order is decomposed into sub-orders, called fulfillment requests, tailored for specific downstream systems. The decomposition process enriches commercial information from the original order by executing rules that derive the technical attributes required to fulfill the order. Industries Order Management uses decomposition relationships to define these rules.

Order decomposition breaks down the original commercial order into technical orders that are custom-designed for fulfillment systems according to use case requirements. The Order Decomposition process does not modify the original order. Instead, the process generates a set of Fulfillment Requests (FR), each containing Fulfillment Request Lines (FRL). An FRL is a wrapper for the technical product specification defined in the catalog in a similar manner in which the Order Item is a wrapper for the commercial product specification. The FRL has an action that is identified during the decomposition process based on analysis of the current technical inventory and the desired state of the technical inventory at the end of the fulfillment process. The FRL action is calculated by the decomposition module and is not a direct copy of the related source order item. The destination (FRL) action might be completely different from the source order item action.

Order Decomposition is driven from the configuration of the technical catalog, which includes the definition of the technical product specifications and decomposition relationships defined between commercial entities and technical entities. All technical product specifications influence how Order Management decomposes those specifications through the Scope field.

A decomposition relationship creates a one-to-one (1:1) relationship between a source product and a destination product. To create a one-to-many (1:M) relationship, you can create multiple decomposition relationships for any given source product. Finally, you can also create many-to-one (M:1) relationships by using multiple decomposition relationships and the Scope function.

**Decomposition Relationships**

![A chart showing one to one, one to many, and many to one relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_decomp_relationships.png)

- **[One-to-One Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_one_to_one_decomposition_229681.htm&release=264.0.0&type=5)**  
    A common use case for a one-to-one order decomposition involves an offer containing multiple products of the same type that must be activated individually.
- **[One-to-Many Decomposition Relationship](https://help.salesforce.com/s/articleView?id=ind.comms_t_one_to_many_decomposition_relationship_229714.htm&release=264.0.0&type=5)**  
    There are different types of decompositions relationships, including the one-to-many type. A common use case for a one-to-many order decomposition is an offer containing a product that affects multiple fulfillment systems.
- **[Many-to-One Decomposition Relationship](https://help.salesforce.com/s/articleView?id=ind.comms_t_many_to_one_decomposition_relationship_229740.htm&release=264.0.0&type=5)**  
    Order Management Standard supports many-to-one (M:1) attribute propagation in multi-level decomposition. For M:1 decomposition, Order Management Plus displays multiple assets for a single Inventory Item and multiple Source Order Items for a single decomposed Order Item.
- **[Product Class Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_product_class_decomposition_229747.htm&release=264.0.0&type=5)**  
    The product catalog can define multiple products of the same type. Typically, these products require the same fulfillment in Order Management, which means that they decompose the same way.
- **[Grouping Multiple Fulfillment Requests into One Request](https://help.salesforce.com/s/articleView?id=ind.comms_t_grouping_multiple_fulfillment_requests_into_one_request_230139.htm&release=264.0.0&type=5)**  
    A common use case for grouping multiple fulfillment requests into one fulfillment request may involve a business process that requires all STB devices needing provisioning to be sent simultaneously to the provisioning system.
- **[Model a Product as an Attribute](https://help.salesforce.com/s/articleView?id=ind.comms_t_model_a_product_as_an_attribute_230155.htm&release=264.0.0&type=5)**  
    To reduce the catalog size, you may be able to model a product as an attribute. This translates to an attribute that has a true or false value that symbolizes whether the customer has the product or not.
- **[One-Time Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_one_time_decomposition_230193.htm&release=264.0.0&type=5)**  
    One-time decomposition is also known as Event Service, and allows you to configure a product specification as "not assetizable" for any one-time events, such as customer email notifications.
- **[Augment Callout with Temporary Information](https://help.salesforce.com/s/articleView?id=ind.comms_t_augment_callout_with_temporary_information_230208.htm&release=264.0.0&type=5)**  
    Augmenting a callout with temporary information combines the Grouping pattern with the Event Service pattern to achieve the desired result. You interact with the Device Inventory and inform the system of all the STBs leased to the customer.
- **[Mapping Temporary Information to a Technical Product](https://help.salesforce.com/s/articleView?id=ind.comms_t_mapping_temporary_information_to_a_technical_product_230225.htm&release=264.0.0&type=5)**  
    You can use the Order Management Decomposition Relationship screen to map virtually any field or attribute from the source to the target.