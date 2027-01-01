---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d6ea241e4b040cab50d118db2b4d4b4c26ab54a220784e01636b39296cd86d1
title: Set Up Your B2B Store Inventory Using the Commerce Setup Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_set_up_inventory_with_csa.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_inventory_with_csa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b469754e31acd96e6498bd27cd83d2052241ee485a4bac535c9232458e5496fb
description: The Commerce Setup Assistant configures most of the settings required to use Omnichannel Inventory. Some manual steps are required to complete the implementation.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Your B2B Store Inventory Using the Commerce Setup Assistant

The Commerce Setup Assistant configures most of the settings required to use Omnichannel Inventory. Some manual steps are required to complete the implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Run the Commerce Setup Assistant if you haven’t already.
    1. From Setup, in the Quick Find box, enter Commerce Setup Assistant.
    2. On the Salesforce Commerce Setup tile, click **Get Started**.
2. When the Commerce Setup Assistant finishes and you’ve created your store, sync location information with Omnichannel Inventory.
    
    A default location group (store name) and fulfillment location (warehouse) were created for your storefront.
    
    1. In the navigation sidebar, select a store from the Store dropdown.
    2. Select **Settings** | **Store**.
    3. On the Inventory tab, click **Location Management** and then **Commit Changes**.
        
        When you add or make changes to locations or location groups, you must commit the changes for them to be available in Omnichannel Inventory.
3. Add inventory SKUs.
    
    You can add up to 20 SKUs at a time.
    
    1. In the navigation sidebar, select a store from the Store dropdown.
    2. Select **Merchandising | Inventory**.
    3. Click **Add Inventory**.
    4. Select a location and enter a SKU that matches the SKU from your product catalog.
    5. Add quantity on hand and safety stock information.
    6. To add another item, click **Add SKU**, or click **Save**.
4. Turn on the inventory service so that the storefront can check for item availability.
    
    If you don’t turn on inventory, fulfillment orders aren’t created.
    
    1. In the navigation sidebar, select a store from the Store dropdown.
    2. Select **Settings | Store**.
    3. On the Inventory tab, click **Turn On**.
        
        If the button isn’t available and you see an error message, you don't have field-level security to turn on the inventory service.

#### See Also

- [Manually Set Up Inventory for a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_inventory_manually.htm&release=264.0.0&type=5 "You can manually configure Salesforce Omnichannel Inventory or a third-party inventory service if you don’t want to use the Commerce Setup Assistant.")