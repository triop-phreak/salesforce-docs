---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a225f2ec5e143a24298b59ad373f49f425b0bc58a081a0ab9312b31956424f7
title: Connecting Omnichannel Inventory to Multiple B2C Commerce Instances
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_b2c_multiconnect.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_b2c_multiconnect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a8a2299d4d56da7df70d3700b7af0816a312adf6848adf2ff5d9824c0dc141
description: You can connect storefronts from multiple B2C Commerce instances or realms to a single Omnichannel Inventory instance so that all inventory is powered from a single source. All orders from the various instances are sent to a single order management for processing.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Connecting Omnichannel Inventory to Multiple B2C Commerce Instances

You can connect storefronts from multiple B2C Commerce instances or realms to a single Omnichannel Inventory instance so that all inventory is powered from a single source. All orders from the various instances are sent to a single order management for processing.

The Omnichannel Inventory integration is enabled for the entire B2C Commerce instance. After Omnichannel Inventory is activated, all sites within that instance switch to Omnichannel Inventory. You can’t enable Omnichannel Inventory for an individual site in the B2C Commerce instance.

All quota limits are applied at the Omnichannel Inventory instance level. When you’re connecting multiple B2C Commerce instances to a single Omnichannel Inventory instance, consider whether the Omnichannel Inventory limits will support your needs as they expand across multiple B2C Commerce instances and realms.

You can also connect production and stage instances to a single Omnichannel Inventory instance to work in a stage environment with real production data without needing to replicate the data. However, don’t make changes to the data.

![Omnichannel Inventory provisioning and connection to B2C Commerce examples](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/inv_omnichannel_inventory/images/connect_oci_to_multipleb2c_instances.png)

To connect one or more B2C Commerce instances to one Omnichannel Inventory instance, use the B2C Commerce Connections page in Salesforce (see [Set Up the Connection Between Omnichannel Inventory and B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.oci_impl_set_up_trust.htm&release=264.0.0&type=5 "This process includes steps in Salesforce and B2C Commerce instance Business Manager.")).

## Considerations

- When initially adding the Omnichannel Inventory license to Salesforce, determine if you want to use an existing or new org.
    - If you’re using an existing org, consider who requires licenses, access, and visibility to Omnichannel Inventory.
    - If you’re creating an org, this data will be separate from other orgs, so consider how data sharing and segmenting will be impacted.
- Determine how many sandbox copies to create as part of your development and implementation setup.
    - To clone a sandbox, see [Create, Clone, or Refresh a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create_parent.htm&type=5&language=en_US).
    - To apply an Omnichannel Inventory license to a sandbox, see [Match production and sandbox licenses without a sandbox refresh](https://help.salesforce.com/s/articleView?id=000335272&type=1&language=en_US).