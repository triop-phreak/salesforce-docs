---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fef455fec454183dcd96aaffe4ccf021a6fcf30c1b4acc9eefbd2c3b4cd247e9
title: Set Up BOPIS and BOFIS Order Import from Salesforce Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_sf_int_oms_bopis_bofis_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oms_bopis_bofis_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ca144083033552045cebb8d1d769c56e8e083106bd6ff0b42e1b5bf964af17d
description: Import BOPIS and BOFIS fulfillment orders into Point of Sale. Turn on the OMS job, configure BOPIS in OMS Config, and map locations to your stores.
products:
  - Commerce
release: "264"
---
# Set Up BOPIS and BOFIS Order Import from Salesforce Order Management

Import BOPIS and BOFIS fulfillment orders into Point of Sale. Turn on the OMS job, configure BOPIS in OMS Config, and map locations to your stores.

The OMS job imports fulfillment orders from Salesforce Order Management into Point of Sale. Point of Sale checks the delivery method name of each order against the delivery method names in OMS Config. A match makes the order a buy online, pick up in store (BOPIS) order. Point of Sale treats all other in-store fulfillment methods as buy online, fulfill in store (BOFIS) orders. Point of Sale uses the fulfillment order's location to find the store that fulfills the order.

1. In CMS, go to **Feeds** | **Scheduled Feeds**.
2. Configure and turn on the OMS job. Update the frequency to run every 5–10 minutes.
3. In CMS, go to **Integrations** | **OMS Config**. Edit a Salesforce OMS configuration and turn on the **BOPIS**.
4. Enter the delivery method names of the BOPIS orders that Point of Sale processes, such as Store Pickup GBP.
5. Enter the order statuses that Point of Sale imports for BOPIS and BOFIS orders.
6. Enter the order statuses that Point of Sale sends to Salesforce Order Management for packed, delivered, and canceled orders.
    
    For details on the status updates, see [BOPIS and BOFIS Status Updates to Salesforce Order Management](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oms_bopis_bofis_status.htm&release=264.0.0&type=5 "Point of Sale updates Salesforce Order Management fulfillment orders as associates pack, deliver, and ship orders. BOFIS shipping needs extra setup.").
7. Map Salesforce Order Management locations to Point of Sale stores.
    
    Point of Sale maps a location to a store with the location name or a custom field. If you can't update the location name with the Point of Sale store ID, use a custom field.
    
    1. In Salesforce Order Management, create a custom field on the Location object, such as `warehouseID__c`. Enter the Point of Sale store ID in the field.
    2. In OMS Config, configure the mapping for the custom field.
    
    This Location record stores the Point of Sale store ID `121` in the `warehouseID__c` custom field. Point of Sale retrieves the store ID from `warehouseID__c` and pulls the full store details from Point of Sale.
    
    ```
    {
       "attributes": {
          "type": "Location",
          "url": "/services/data/v66.0/sobjects/Location/131SB000000ghGfYAI"
       },
       "Id": "131SB000000ghGfYAI",
       "Name": "890 - QA-QASN: Hillsdale Mall Store",
       "warehouseID__c": "121"
    }
    ```
8. Verify the import with a new fulfillment order.
    1. In Salesforce Order Management, review the FulfillmentOrderId, FulfilledFromLocationId, and Status of the fulfillment order.
    2. Confirm that the fulfillment order status appears in the Order Statuses to Import list in OMS Config.
    3. Check the fulfilled location of the order to get the location details.
    4. Find the order in the Point of Sale app. In CMS, go to **Orders** | **BOPIS Reports**.
        
        An imported order number looks like `PS00001001 FO-0504` or `24336870 - FO-16059931`.

BOFIS orders need a custom field and an event in Salesforce Order Management. See [BOPIS and BOFIS Status Updates to Salesforce Order Management](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oms_bopis_bofis_status.htm&release=264.0.0&type=5 "Point of Sale updates Salesforce Order Management fulfillment orders as associates pack, deliver, and ship orders. BOFIS shipping needs extra setup.").