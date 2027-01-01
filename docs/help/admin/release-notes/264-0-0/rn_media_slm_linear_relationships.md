---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50a3873a091da049084148a077dc2d320f09b6ff0290dc06361f1d54d55bcca1
title: Model Product Dependencies Without Bundling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_media_slm_linear_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_media_slm_linear_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cadc4c078720aacfbb22353eab5976944479422258ba416c2b14e9c2810d76b
description: Use the Relies On relationship type to model dependencies between products and classifications while preserving each product’s price, term, and lifecycle. When a sales rep adds a product with a Relies On rule to a quote or order, Salesforce links it to an eligible related product. If multiple products qualify, the sales rep selects one. The relationship carries forward from quote to order to asset and persists through amendments, keeping product dependencies accurate throughout the customer lifecycle.
products:
  - Cross Cloud
release: "264"
---
# Model Product Dependencies Without Bundling

Use the Relies On relationship type to model dependencies between products and classifications while preserving each product’s price, term, and lifecycle. When a sales rep adds a product with a Relies On rule to a quote or order, Salesforce links it to an eligible related product. If multiple products qualify, the sales rep selects one. The relationship carries forward from quote to order to asset and persists through amendments, keeping product dependencies accurate throughout the customer lifecycle.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Media Cloud — Advanced.

#### See Also

- [_Salesforce Help_: Set Up Linear Relationships](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_set_up_linear_relationships.htm&language=en_US)
- [_Salesforce Help_: Manage Linear Relationships](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_manage_linear_relationships.htm&language=en_US)