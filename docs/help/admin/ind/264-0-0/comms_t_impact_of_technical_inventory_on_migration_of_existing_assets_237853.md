---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b253b456af00cb2fe68f1bd5f25218eef4cb85fd037f3a533c5069263085e876
title: Impact of Technical Inventory on Migration of Existing Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_impact_of_technical_inventory_on_migration_of_existing_assets_237853.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_impact_of_technical_inventory_on_migration_of_existing_assets_237853.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 674cc8c5a8c791083a60c28671ebbbd88cd931cf036d4de40f6286aa879ee0ea
description: In many cases, Industries Order Management is deployed for customers that already have large databases of existing assets. This deployment requires a process for asset migration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Impact of Technical Inventory on Migration of Existing Assets

In many cases, Industries Order Management is deployed for customers that already have large databases of existing assets. This deployment requires a process for asset migration.

Note that solutions that are based on asset creation solely through orders processed by Industries Order Management will always have all assets and inventory items synchronized.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

This topic is relevant for people who use Vlocity decomposition to decompose commercial products into technical products. If you do not use decomposition, then there are no fulfillment request lines, and therefore no inventory items involved, and you can ignore this page.

However, when planning for the asset migration, the project team should also consider the inventory items.

One solution for creating the inventory items is to run a No Change order through Order Management after the assets have been migrated to the Asset table and all fields are in good standing. To do this, you can:

1. Create a Move, Add, Change, or Delete (MACD) order from the migrated assets that does not change anything in the assets, such as having a NoChange action for all order items. The order is then decomposed, which generates the required Fulfillment Request Lines based on the decomposition rules.
2. Assetize the decomposed order. Assetization is currently only available through an Orchestration Item. Therefore, you need to create and execute an orchestration plan. To avoid any impact on fulfillment systems, this plan is dedicated to the migration process and contains one single task - Assetize.

The process described above is query and computation-intensive, and performing this for a large database will take time. One option to mitigate this is to fix the account on-demand. This means detecting the root products that were migrated at the time when a new MACD order was created. Before creating the MACD order, perform the migration process automatically, such as generating the inventory items, and only proceed with the real MACD order that the user intends to create after the migration order has completed.

In the absence of the migration process, you may notice that a MACD order generates Fulfillment Request Lines with Add action for all non-existent inventory items, which is not desirable because it leads to an entirely different fulfillment from what you need.

Another alternative is to use ETL to pre-load inventory items to the Order Management database. Note the following:

- The Order Management database contains inventory items. Those inventory items have links to the corresponding records in Salesforce:
    
    - Assets: Asset Ref No is used to indicate the corresponding asset in Salesforce. For data migration, use any unique value.
    - Customer accounts: These accounts, such as Billing and Customer Service, are linked through a Salesforce record ID.
- Customer accounts must exist before loading inventory items to the Order Management database.

To pre-load inventory items to the Order Management database:

1. In parallel, load Vlocity CRM and load Order Management data to the Order Management staging database. Customer account IDs are artificial at this stage.
2. Load mapping between Migration (artificial) IDs and Salesforce IDs.
3. Load data from Order Management staging to the operational Order Management database.
    
    ![Order Management diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_preload_inventory_items.png)