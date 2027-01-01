---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24fd40bd5d1579c4b05e8033529fe63e11243461a1d2518e1d6be2121c274d4c
title: One-to-Many Decomposition Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_one_to_many_decomposition_relationship_229714.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_one_to_many_decomposition_relationship_229714.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9fc865f2d7680cf41a7708a4763182922ae05ee1a99e888574252c61fd3f1e3
description: There are different types of decompositions relationships, including the one-to-many type. A common use case for a one-to-many order decomposition is an offer containing a product that affects multiple fulfillment systems.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# One-to-Many Decomposition Relationship

There are different types of decompositions relationships, including the one-to-many type. A common use case for a one-to-many order decomposition is an offer containing a product that affects multiple fulfillment systems.

When a product must be sent to more than one system, you need to decompose the service into multiple technical products that are specific to those systems. For example, a TV Service Offer contains a TV Service product that must be activated through a provisioning system. Additionally, the charges defined in the service must be sent to a billing system. Depending on customer processes, other systems may also be affected.

The TV Service information must be sent to more than one system, so you need to decompose the service into multiple technical products that are specific to those systems:

1. Create a **TV Service Activation** technical specification according to the needs of the provisioning system.
2. Define a decomposition relationship between **TV Service** and **TV Service Activation** and map the information accordingly.
3. Create a **TV Service Billing** technical specification according to the needs of the billing system.
4. Define a decomposition relationship between **TV Service** and **TV Service Billing** and map the information accordingly.