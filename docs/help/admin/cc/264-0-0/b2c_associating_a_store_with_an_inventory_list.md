---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42b68eea367d376cda1348839a72d79ce89dc59043e70f2c9e773301a3d43a04
title: Associate a Store with an Inventory List in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_associating_a_store_with_an_inventory_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_associating_a_store_with_an_inventory_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35b1cdd28884e38a0966f9c93fe6d2f41d28fb62aa92a8ea978c45ba5f7ed924
description: Offer customers the pick-up from store capability within your storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Associate a Store with an Inventory List in B2C Commerce

Offer customers the _pick-up from store_ capability within your storefront.

Offer customers the _pick-up from store_ capability within your storefront.

In Salesforce B2C Commerce, use the _order_ API to implement a pick-up-from-store scenario by associating a basket product line item with an inventory list. Use Business Manager to assign a store to an inventory list. Then programmatically retrieve an associated product inventory list from the _Store_ object. See [Inventory Management](https://help.salesforce.com/s/articleView?id=cc.b2c_inventory_management.htm&release=264.0.0&type=5 "To manage storefront inventory data, connect B2C Commerce to an external inventory management system that serves as your system of record. Rely on the platform for basic tracking or integrate Salesforce Omnichannel Inventory to access advanced availability features. This integration makes sure of accurate stock levels and supports complex fulfillment scenarios.").

1. Associate stores with inventory lists in Business Manager.
    1. Define your inventory lists. See [Create Inventory Lists and Records](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_inventory_records.htm&release=264.0.0&type=5 "Use B2C Commerce Business Manager to create inventory lists and records.").
    2. Define your stores. See [Create Stores in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_stores.htm&release=264.0.0&type=5 "Use Business Manager to manage store location information, such as addresses, locations, and hours of business, which appears in your storefront.").
    3. Associate each store with an inventory list. See [Create Stores in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_stores.htm&release=264.0.0&type=5 "Use Business Manager to manage store location information, such as addresses, locations, and hours of business, which appears in your storefront.").
2. Use the B2C Commerce API to add this functionality to your application.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d114415e110-option" id="d114415e114">getInventoryList ()</td><td style="vertical-align:top;" headers="d114415e110-desc d114415e114">Use to retrieve an associated product inventory list from the <em>Store</em> object. Returns the associated <em>dw.catalog.ProductInventoryList</em> object. From <em>dw.catalog.Store.</em></td></tr></tbody></table>