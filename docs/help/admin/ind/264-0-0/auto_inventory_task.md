---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90a2745102eb05189517aa2ca514b97935dfa23f65fde8c78879265276e55d14
title: Manage Products and Locations in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_inventory_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_inventory_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44391a97933afdf94d133ddaea7aca1b730d7d33155f454199c56b4501031344
description: Track products at specific locations such as, manufacturing plants, warehouses, dealer lots, and dealer showrooms. Create locations, products, product items, and product transfers to track stock and movement of products between dealerships, or other inventories.
products:
  - Automotive
release: "264"
---
# Manage Products and Locations in Automotive Cloud

Track products at specific locations such as, manufacturing plants, warehouses, dealer lots, and dealer showrooms. Create locations, products, product items, and product transfers to track stock and movement of products between dealerships, or other inventories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

1. Create Location records that are marked as inventory locations.
    1. From the App Launcher, find and select **Locations**.
    2. Click **New**.
    3. Enter a location name.
    4. Select a location type such as Warehouse, Site, Van, or Plant.
    5. If inventory is stored at the location, select **Inventory Location**.
    6. If the location can be moved, like a van or tool box, select **Mobile Location**.
    7. Complete the other fields as appropriate.
    8. Save your changes.
        
        ![An inventory location.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_inventory_location.png)
2. Associate the location to an account.
    1. From the App Launcher, find and select **Accounts**.
    2. Open an Account record and go to the Related tab.
    3. Click **New** on the Associated Locations related list.
    4. Select a Location.
    5. Select Active From and Active To dates.
    6. Save your changes.
        
        ![Associated Locations for an account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_inventory_associated_locations_rl.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
        
        Note If you’re using vehicle inventory search capabilities, make sure one location is not associated with multiple accounts. For example, the Neo Dealer Showroom Texas location should only be linked to a single dealer account.
3. Create Product records that are serialized or deserialized.
    
    For serialized products, each product item represents a single item in your inventory: For example, a gear box with serial number 0165 stored at the dealer lot at Neo Motors New York. If you choose not to assign serial numbers, you can specify a quantity on each product item.
    
    1. From the App Launcher, find and select **Products**.
    2. Click **New**.
    3. For the Transfer Record Mode, select **Send and Receive** or **Receive**.
    4. Enter the Product Name.
    5. Click **Save.**
    6. From the App Launcher, open **Serialized Products** and click **New**.
    7. Enter the Serial Number.
        
        If you’re using vehicle inventory search capabilities, make sure the vehicle identification number matches the serial number to be considered as inventory.
    8. Select a Product Item or an Asset depending on whether the product is accounted for in inventory or not.
    9. Save your changes.
        
        ![A Serialized Product record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_inventory_serialized_product.png)
4. Create Product Item records.
    
    1. From the App Launcher, find and select **Product Items**.
    2. Click **New**.
    3. In the Product Name field, select the product you’re creating an inventory for.
    4. In the Location field, select the location you created for the product’s inventory.
    5. In the Quantity On Hand field, enter a value as follows.
    
    - If your product is serialized, then enter 0. This number is automatically updated with each serial number you create for this inventory.
    - If your product isn’t serialized, enter the actual quantity available at that inventory.
    
    1. Enter a unit of measure for the quantity and save your record.
        
        If your product is serialized, then the unit of measure must be Each.
    2. Save your changes.
        
        The Product Item Transactions related list on the product item now contains a Replenished transaction that tells you when the product item was created. If you update a product item, a new product item transaction is created with a type of Adjusted and a quantity that is the difference between the old and new Quantity On Hand.![A Product Item record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_inventory_product_item.png)
5. Create Product Transfer records.
    
    Typically, you create product transfers in response to a product request. Create one product transfer for each product request line item so that you can track the status of each part.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note If you use the Criteria-Based Search and Filter feature, you can select vehicles from the search results and transfer them to a selected destination location. The application automatically creates Product Transfer records for the underlying serialized products when the action is successfully completed.
    
    1. From the App Launcher, find and select **Product Transfers**.
    2. Click **New**.
    3. Enter a source product item or product.
    4. Enter the quantity to transfer and the Quantity Unit of Measure.
    5. If it’s not already populated, enter the related product request line item.
    6. Enter the destination, and if applicable, the source location.
    7. Enter the expected pickup date.
    8. Add a description.
    9. After the transferred parts are received, select **Received**.
    10. Update these fields: Received By, Quantity, Received checkbox, and Status.
        
        After you mark a product transfer received, you can’t undo it.
    11. Save your changes.
        
        ![A Product Transfer record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_inventory_product_transfer.png)
6. Create Product Fulfillment Location records.
    
    This object is available with the Partner Visit Management permission set license.
    
    1. From the App Launcher, find and select **Product Fulfillment Locations**.
    2. Click **New**.
    3. Enter a name for your product fulfillment location.
    4. Select a product in the Product field.
    5. Select the inventory location in the Fulfillment Location field.
    6. In the Responsible User field, select the user in charge of this inventory.
    7. Save your changes.
        
        ![Product Fulfillment Location record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_prod_fulfillment.png)