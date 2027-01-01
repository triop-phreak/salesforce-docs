---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b2eb77d44f1f7c96f57dcd46984b02eb5631ba53c3575c2c7438fae11b855ff
title: Inventory Management Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34847aafc2d63661a40ee089c951bee6afa0cbf274e4f3c5276e3ff7270e844d
description: Point of Sale inventory management provides a lightweight inventory management system that will allow customers to manage inventory across stores, online, and digital warehouses.
products:
  - Commerce
release: "264"
---
# Inventory Management Overview

Point of Sale inventory management provides a lightweight inventory management system that will allow customers to manage inventory across stores, online, and digital warehouses.

**Inventory Life Cycle**

![Diagram showing the inventory life cycle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_mgmt_lifecycle.png)

- **[Set Up Inventory Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_setup.htm&release=264.0.0&type=5)**  
    Enable Point of Sale inventory management and store-level inventory tracking in CMS to streamline inventory processes and improve stock accuracy. Follow the steps to configure and schedule store inventory feeds for automated updates.
- **[Inventory Receiving](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_receiving.htm&release=264.0.0&type=5)**  
    Inventory receiving methods enable stores to track and manage incoming merchandise efficiently. Blind receiving allows the addition of items to store inventory without an ASN, while store-to-store transfers optimize inventory levels based on demand. Corporate-initiated transfers and advanced shipping notices (ASN) provide centralized control and streamline the receiving process from warehouses or suppliers.
- **[Inventory Transfer Out](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_transfer_out.htm&release=264.0.0&type=5)**  
    Inventory Transfer Out enables stores to initiate transfers directly from the Retail Cloud POS. Corporate can also create transfer orders through CMS or file uploads, adjusting inventory based on demand and supply. By facilitating efficient inventory management, stores can promptly address surges in demand.
- **[Store Operations](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_store_operations.htm&release=264.0.0&type=5)**  
    Cycle count lets stores perform regular inventory audits, and then make any needed changes. With full cycle count, you can audit all of a store's products, and with partial cycle count, you can audit only select merchandise.
- **[Inventory Buckets](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_buckets.htm&release=264.0.0&type=5)**  
    Point of Sale supports the following inventory buckets - Sellable Quantity, Allocated Quantity, Safety Stock, Quantity On Hand, Quantity In Transit, Quantity On Order, Not for sale, Returned items, and Floor/Demo items.
- **[Sample Data Movement](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_sample_data.htm&release=264.0.0&type=5)**  
    This table walks you through a Point of Sale Store Lifecycle and how inventory buckets are impacted as different transactions are happening in-store.
- **[Inventory Adjustments](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_adjustments.htm&release=264.0.0&type=5)**  
    Store inventory management lets merchants view and adjust product counts through the CMS. Full and delta inventory feeds allow for comprehensive or incremental updates from external systems. Merchants can also integrate with the Point of Sale platform to update store inventory via API calls. The system tracks inventory based on order details, decrementing counts for in-store purchases and allocating stock for online orders.
- **[Inventory Types](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_types.htm&release=264.0.0&type=5)**  
    Point of Sale supports both online and in-store inventory. Online inventory can be managed via Feed, CMS, and API.