---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5e840cac35d771b18ea3a9ab1e7aa521a6ba8da5a21c1581fe19ee72dfd01e6
title: Omnichannel Inventory Data Synchronization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_omnichannel_inventory_data_synchronization.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_omnichannel_inventory_data_synchronization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5af00516522a50593a3c9bdac46ccee955ea49f234a0b0c150ff2080734371c8
description: Omnichannel Inventory availability data is eventually consistent, so an update can take a few seconds to appear in the B2C Commerce UI or API. Knowing how B2C Commerce caches and refreshes this data helps you interpret availability during and after inventory reservations.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Omnichannel Inventory Data Synchronization

Omnichannel Inventory availability data is eventually consistent, so an update can take a few seconds to appear in the B2C Commerce UI or API. Knowing how B2C Commerce caches and refreshes this data helps you interpret availability during and after inventory reservations.

## Eventual Consistency

Visible inventory availability data is eventually consistent, meaning that an update can take time (usually a few seconds) to be reflected in the UI or API. Therefore, when B2C Commerce makes an inventory reservation in Omnichannel Inventory, you can’t assume that availability data immediately reflects the quantities assigned to that reservation. However, Omnichannel Inventory processes reservation requests sequentially, so a reservation request succeeds only if inventory is actually available to fulfill that order.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important The inventory data cache is limited to 100,000,000 records.

## B2C Commerce Inventory Modes

B2C Commerce can be in one of three inventory modes:

- Commerce Platform Inventory: B2C Commerce handles availability and reservations internally. The integration isn’t active.
- OCI Cache Enabled: Omnichannel Inventory is populating the availability data cache. However, B2C Commerce still handles availability and reservations internally.
- Omnichannel Inventory: The integration is active and B2C Commerce exclusively uses availability data in the cache and sends reservation requests to Omnichannel Inventory.

Initially, B2C Commerce is in Commerce Platform Inventory mode. When you first activate the integration with Omnichannel Inventory, B2C Commerce changes to OCI Cache Enabled mode. When the cache is ready, it can change to Omnichannel Inventory mode. The current mode appears on the Omnichannel Inventory Integration page in Business Manager.

## Availability Search Index

When B2C Commerce is in Commerce Platform Inventory mode or OCI Cache Enabled mode, the availability index is built using B2C Commerce inventory availability data. When B2C Commerce is in Omnichannel Inventory mode, the availability index is built using cached availability data from Omnichannel Inventory.

Selecting Omnichannel Inventory mode triggers a full rebuild of the availability index. Otherwise, the availability index functions normally.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Building the availability index from the cached Omnichannel Inventory data takes about the same amount of time as building it from B2C Commerce inventory data.

#### See Also

- [Omnichannel Inventory Integration Setup and Configuration](https://help.salesforce.com/s/articleView?id=cc.b2c_omnichannel_inventory_integration_setup_config.htm&release=264.0.0&type=5 "Plan and implement your integration of Salesforce Omnichannel Inventory with B2C Commerce.")
- [Omnichannel Inventory Location Graph Changes](https://help.salesforce.com/s/articleView?id=cc.b2c_omnichannel_inventory_location_graph_changes.htm&release=264.0.0&type=5 "When you manage inventory with Omnichannel Inventory, changes to the location graph in Omnichannel Inventory require coordinated updates in B2C Commerce. To make any of the changes described here, follow the appropriate steps in order.")
- [Troubleshooting the Omnichannel Inventory Integration](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_omnichannel_inventory_integration.htm&release=264.0.0&type=5 "If you experience any of these problems with your B2C Commerce Omnichannel Inventory integration, try these steps.")