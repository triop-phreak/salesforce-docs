---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de341ee6ffad91fdc702dbf98ac33afcf466955c542f9609374da17663090fe7
title: Define Product Dependencies with Linear Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_define_product_dependencies_linear_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_define_product_dependencies_linear_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 736f9e3f5b60b5569499398731613668c78f36971f7a85de2ef7763d09d91fc4
description: Model real-world dependencies between products and classifications without locking them into a bundle. With the Relies On relationship type, specify that one product (the source) relies on another (the related product). Each product keeps its own price, term, and lifecycle. When a sales rep adds a product with a Relies On rule to a quote or an order, the system links it to an eligible related product, or prompts to choose one if multiple products match. The relationship flows from quote to order to asset and persists through amendments, keeping dependencies accurate across the lifecycle.
products:
  - Cross Cloud
release: "264"
---
# Define Product Dependencies with Linear Relationships

Model real-world dependencies between products and classifications without locking them into a bundle. With the Relies On relationship type, specify that one product (the source) relies on another (the related product). Each product keeps its own price, term, and lifecycle. When a sales rep adds a product with a Relies On rule to a quote or an order, the system links it to an eligible related product, or prompts to choose one if multiple products match. The relationship flows from quote to order to asset and persists through amendments, keeping dependencies accurate across the lifecycle.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Communications Cloud Advanced.

#### See Also

- [_Salesforce Help:_ Linear Relationships in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_linear_relationships_in_revenue_cloud_for_communications.htm&language=en_US)