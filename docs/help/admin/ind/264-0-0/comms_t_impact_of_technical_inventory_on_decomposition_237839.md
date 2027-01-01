---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1922fce24e434bc8ec578783f1dd5c0c76324e6db0bcd2fce5c72ecd3505f904
title: Impact of Technical Inventory on Decomposition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_impact_of_technical_inventory_on_decomposition_237839.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_impact_of_technical_inventory_on_decomposition_237839.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c602eadc64998d552f04f168af8c21976bd5e7888c4a15f6433fb11f1c16e8bc
description: "The decomposition component takes the order (customer request) and computes the technical requests needed to fulfill that order. When doing so, the decomposition will build two images:"
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Impact of Technical Inventory on Decomposition

The decomposition component takes the order (customer request) and computes the technical requests needed to fulfill that order. When doing so, the decomposition will build two images:

- The current state, which is comprised of both assets and inventory items.
- The to-be state, which is how the account should look when the order is complete. This image also includes asset and inventory items.

Decomposition then compares the two images and generates the necessary fulfillment requests based on the difference.

Thus, if decomposition conditions exclude the relationship from the decomposition, it does not necessarily mean that the decomposition will not output a Fulfillment Request Line for that technical product. The Decomposition Request is not triggered by the condition, but because there is an inventory item, the decomposition creates a Fulfillment Request that reflects the actions to apply to that inventory item to fulfill the user's request. Therefore, technical items are handled in a manner similar to customer assets. Technical items are created, modified and deleted, so when you exclude a Decomposition Request through conditions, the system interprets that as a delete.