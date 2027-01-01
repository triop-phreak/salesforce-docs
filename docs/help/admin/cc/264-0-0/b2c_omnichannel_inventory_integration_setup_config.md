---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ce53876000f6f9f148c30c017292f101474f3e72a36645dc4ddd1cbfac4f40e
title: Omnichannel Inventory Integration Setup and Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_omnichannel_inventory_integration_setup_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_omnichannel_inventory_integration_setup_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad1d5f48e2ebe29089d6d390fa3095f6c9886f0f5818c59e50a1af1fcff73662
description: Plan and implement your integration of Salesforce Omnichannel Inventory with B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Omnichannel Inventory Integration Setup and Configuration

Plan and implement your integration of Salesforce Omnichannel Inventory with B2C Commerce.

## Planning the Integration

Before you begin, review the organization of your inventory and design a system to meet your specific business needs. Some of the decisions to consider include:

- How to handle data imports from an external system of record, such as a WMS.
- Which physical and virtual inventory locations to include in the Omnichannel Inventory location graph.
- Which locations and location groups to associate with inventory lists in B2C Commerce.
- Whether to use B2C Commerce stores to associate inventory lists with order product line items. If so, how to map stores to the location graph.

If you’re adding Omnichannel Inventory to an existing B2C Commerce implementation, these considerations also apply:

- How to map your existing sites, stores, and inventory locations to locations and location groups in Omnichannel Inventory.
- How to associate inventory lists that are used for orders but not assigned to a site with locations or location groups in Omnichannel Inventory. (For example, lists assigned to a store.)
- Whether any existing customizations are incompatible with Omnichannel Inventory, and whether to reimplement them in Omnichannel Inventory. That includes any customization that creates or modifies individual product inventory records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Open Commerce API (OCAPI) calls to the `inventory_lists/{inventory_list_id}/product_inventory_records` endpoint aren’t compatible with Omnichannel Inventory.
- Whether any other existing customizations or business processes can benefit from being reimplemented in Omnichannel Inventory.
- How to transfer any existing inventory data import processes from B2C Commerce to Omnichannel Inventory.
- How to manage the cutover from the existing implementation to the integrated system. For example, Plan an order moratorium while switching to the new system for managing availability data.

## Implementing the Integration

Setup and configuration of the integrated inventory system includes these steps:

- Prepare Omnichannel Inventory
- Prepare B2C Commerce
- Set up the trust relationship between Omnichannel Inventory and B2C Commerce
- Activate the integration

For detailed instructions, see the [Salesforce Omnichannel Inventory Implementation Guide](https://resources.docs.salesforce.com/232/latest/en-us/sfdc/pdf/salesforce_omnichannel_inventory_implementation_guide.pdf).

#### See Also

- [Omnichannel Inventory Data Synchronization](https://help.salesforce.com/s/articleView?id=cc.b2c_omnichannel_inventory_data_synchronization.htm&release=264.0.0&type=5 "Omnichannel Inventory availability data is eventually consistent, so an update can take a few seconds to appear in the B2C Commerce UI or API. Knowing how B2C Commerce caches and refreshes this data helps you interpret availability during and after inventory reservations.")
- [Omnichannel Inventory Location Graph Changes](https://help.salesforce.com/s/articleView?id=cc.b2c_omnichannel_inventory_location_graph_changes.htm&release=264.0.0&type=5 "When you manage inventory with Omnichannel Inventory, changes to the location graph in Omnichannel Inventory require coordinated updates in B2C Commerce. To make any of the changes described here, follow the appropriate steps in order.")
- [Troubleshooting the Omnichannel Inventory Integration](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_omnichannel_inventory_integration.htm&release=264.0.0&type=5 "If you experience any of these problems with your B2C Commerce Omnichannel Inventory integration, try these steps.")