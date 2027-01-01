---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8e77d5d81a3a1a73bfe6af978a0faa98f95563c8f5977db6c0217408beffe6b
title: B2C Commerce Inventory Modes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_b2c_inventory_modes.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_b2c_inventory_modes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52d267c002921b2c12837efa1add7e293cfb257d93dab95dc25419c49cc32420
description: "B2C Commerce can be in one of three inventory modes: Commerce Platform Inventory, OCI Cache Enabled, Omnichannel Inventory."
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# B2C Commerce Inventory Modes

B2C Commerce can be in one of three inventory modes: Commerce Platform Inventory, OCI Cache Enabled, Omnichannel Inventory.

- **Commerce Platform Inventory**: B2C Commerce handles availability and reservations internally. The Omnichannel Inventory integration isn’t active.
- **OCI Cache Enabled**: Omnichannel Inventory populates the availability data cache. However, B2C Commerce still handles availability and reservations internally.
- **Omnichannel Inventory**: The integration is active and B2C Commerce exclusively uses availability data in the cache and sends reservation requests to Omnichannel Inventory.

Initially, B2C Commerce is in Commerce Platform Inventory mode. When you first activate the integration with Omnichannel Inventory, B2C Commerce changes to OCI Cache Enabled mode. When the cache is ready, it can change to Omnichannel Inventory mode. The current mode is shown on the Omnichannel Inventory Integration page in Business Manager.