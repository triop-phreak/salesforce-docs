---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f55673168fcb635205536840842af8cdf76c7745f011bbbc9cad20d84bc6870
title: Many-to-One Decomposition Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_many_to_one_decomposition_relationship_229740.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_many_to_one_decomposition_relationship_229740.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3d3a61e977bb93640edff228a76213cfce04689398219db41ec04872ed68e05
description: Order Management Standard supports many-to-one (M:1) attribute propagation in multi-level decomposition. For M:1 decomposition, Order Management Plus displays multiple assets for a single Inventory Item and multiple Source Order Items for a single decomposed Order Item.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Many-to-One Decomposition Relationship

Order Management Standard supports many-to-one (M:1) attribute propagation in multi-level decomposition. For M:1 decomposition, Order Management Plus displays multiple assets for a single Inventory Item and multiple Source Order Items for a single decomposed Order Item.

A common use case for a many-to-one order decomposition may involve a payload request for a specific fulfillment system that requires information defined on a commercial order item which is different from the natural source item for the Resource-Facing Service (RFS) modeled for that system. For example, when activating the modem for the Broadband Service in provisioning, you need to send a service identifier that is defined and captured on the Internet Service line item. The natural decomposition in this case would be Modem > RFS Modem. To fetch the service identifier from the Internet Service, you need to define a decomposition for Internet Service > RFS Modem. To ensure that it works correctly and only one RFS Modem FRL is generated with information from both sources, set the Scope of the RFS Modem to “Account” or “Order".

If multiple decomposition relationships are defined for the same technical product and multiple mapping rules are defined for the same destination attribute, the attribute value from the first order line item is mapped to the destination fulfillment line item.