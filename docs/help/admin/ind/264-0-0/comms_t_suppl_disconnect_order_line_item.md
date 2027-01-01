---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ecdad89b2f574054802c17fe7d4bb71add53ab4653db8ce3ed60e5ba8498c25
title: Amend Supplemental Action Fails to Propagate to FRL During Decomposition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_suppl_disconnect_order_line_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_suppl_disconnect_order_line_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e68b6d015f942aa9ed07edb7365065b16bb54a2403bc071852af2f36d6ccc458
description: Fulfillment Request Lines (FRLs) aren't created when you disconnect an order line item.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Amend Supplemental Action Fails to Propagate to FRL During Decomposition

Fulfillment Request Lines (FRLs) aren't created when you disconnect an order line item.

An existing inventory item is essential to generate a disconnect FRL. An inventory item isn't created in the original order if the technical product is marked Not Assetizable or if a decomposition relationship or technical product wasn't defined at the time of the original order. Ensure that an inventory item is created in the previous order as Disconnect FRLs are generated only when an existing inventory item can be located.

.