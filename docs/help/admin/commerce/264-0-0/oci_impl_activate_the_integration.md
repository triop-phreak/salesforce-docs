---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4833792e534e82d0dad2a633aedbdd77e3e3588663a3dad15ba2428604ea4cc8
title: Activate the Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_activate_the_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_activate_the_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b1e2f0baf99854b998380237d57e6560782afdca8146fc5c57f5f03dc04e8da
description: Activate the integration and start using Omnichannel Inventory with your B2C Commerce storefront.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Activate the Integration

Activate the integration and start using Omnichannel Inventory with your B2C Commerce storefront.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_important.png)

Important Don’t begin this process until you verify that the initial import of inventory data into Omnichannel Inventory is complete. Use the importStatusLink API endpoint to check the import status.

1. In Business Manager, navigate to **Administration** | **Operations** | **OCI Integration**.
2. In the Omnichannel Inventory Integration Status section, click **OCI Cache Enabled**. B2C Commerce changes to OCI Cache Enabled inventory mode.
3. The Cache Status table begins populating with inventory data. Wait for data to appear for all inventory lists associated with locations and location groups.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_note.png)
    
    Note Normally, the cache requires at least one overnight data import to fully populate. For information on how the cache is populated, see [Omnichannel Inventory Data Synchronization](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/inventory/b2c_omnichannel_inventory_data_synchronization.html) in the B2C Commerce Infocenter.
4. Verify that availability data in B2C Commerce matches the data in Omnichannel Inventory. To view B2C Commerce inventory data in Business Manager:
    1. Verify that availability data in B2C Commerce matches the data in Omnichannel Inventory. To view B2C Commerce inventory data in Business Manager:
    2. Select an inventory list.
    3. Select the **Records** tab for that list, and search for individual products. To review all the products in the list, leave the search field empty, and click **Find**.
    4. Select a product. The **General** tab shows the internal B2C Commerce availability data and the cached Omnichannel Inventory data for that product. Verify that the cached data matches the data in Omnichannel Inventory.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_note.png)
        
        Note Remember that in the OCI Future values, the Quantity is the sum of all future quantities for the product and the date is the date of the earliest future restock.
    5. Repeat the steps for each inventory list and product.
5. After you verify that all the Omnichannel Inventory data is in the cache, you can activate the integration. We recommend that you minimize the risk of overselling during the activation by taking one or more of these actions:
    1. Activate the integration during a quiet business time when you expect few incoming orders.
    2. Take your storefront offline temporarily while you activate the integration.
    3. Before activating the integration, export all orders that already have reserved inventory.
6. Navigate to **Administration** | **Operations** | **OCI Integration**.
7. In the Omnichannel Inventory Integration Status section, click **Omnichannel Inventory**. B2C Commerce changes to Omnichannel Inventory mode. Now B2C Commerce uses the cache for all availability data and sends inventory reservations to Omnichannel Inventory. Individual inventory records in B2C Commerce are read-only.
8. Verify that everything works properly.
9. Start following regular processes for importing inventory data into Omnichannel Inventory.
10. Stop the processes that import inventory data directly into B2C Commerce. Continuing to run them produces warning logs, but doesn’t overwrite the Omnichannel Inventory data cache.