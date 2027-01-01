---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 247f28a2b34125584c81fd2c8507b4da889ee80cfcb23bd85fe5245359c955ee
title: Override the Cardinality of a Child Product Bundle in Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_override_the_cardinality_of_a_child_product_bundle_in_productdesigner_165242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_override_the_cardinality_of_a_child_product_bundle_in_productdesigner_165242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63afbbf0e6a173062856129161a20c5c5f4c6ed80509041c6a2eace92d296c48
description: You can override product cardinality in a bundle. Cardinality overrides must be between the minimum and maximum limits set by the original cardinality.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Override the Cardinality of a Child Product Bundle in Product Designer

You can override product cardinality in a bundle. Cardinality overrides must be between the minimum and maximum limits set by the original cardinality.

For example, if the minimum original quantity is 2, you cannot create a minimum override quantity of 1; the override must be greater than or equal to 2.

The product child item window appears on the right. Notice the existing CARDINALITY settings that were set when a product child item was added to the main product bundle.

1. Click **Create Override**.
2. In the override value fields, change the values for **Min Quantity** and **Max Quantity**.
3. Click **Done**.

[Define Pricing for Offers in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_pricing_for_offers_in_the_product_designer.htm&release=264.0.0&type=5 "You can define price and cost, create promotions and offers, and apply adjustments and overrides.")