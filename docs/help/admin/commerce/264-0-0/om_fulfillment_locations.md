---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e12cb04e488496deffbea52ee1f896fb08f29828aad8c23d61d992f426781a17
title: Configure Fulfillment Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_fulfillment_locations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_locations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a66ebee265e886526a9a630e7889620300f0382a7c9bc871696fa4b50ee3b2f1
description: Configure the location object to represent your locations and, optionally, location priorities. Then create a location record for each fulfillment location.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Fulfillment Locations

Configure the location object to represent your locations and, optionally, location priorities. Then create a location record for each fulfillment location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Object Manager**.
2. Select **Location** | **Fields & Relationships** | **Location Type**.
3. Add your locations to the Location Type Picklist Values.
    
    Examples of a location type are Warehouse or Retail Store.
4. Select a default value.
    1. Click **Edit** for the value.
    2. Select **Default**.
    3. Click **Save**.
5. (Optional for customers using routing) Create a location ranking system to prioritize locations.
    
    If you’re using the Order Management license included with D2C Commerce, you can’t use a priority ranking system.
    
    1. Select **Location** | **Fields & Relationships** | **Priority**.
    2. Add numeric values to the Priority Picklist Values.
        
        The lower the number, the more preferred the location is.
    3. Select a default priority value.
6. Save your changes.
7. Create a location record for each fulfillment location.
    
    If you’re using the Order Management license included with D2C Commerce, you can use only one location.
    
    1. From the App Launcher, select **Locations**.
    2. Click **New**.
    3. Enter a name for the location, and select a value for **Location Type**.
    4. If you plan to use Salesforce Omnichannel Inventory to manage your inventory locations, select **Sync with OCI** for locations and location groups that are part of your Omnichannel Inventory implementation.
    5. If you’re using a routing and have configured a location ranking system, set the priority for the location.
    6. Optionally, limit the number of fulfillment orders assigned to a location by defining its fulfillment order capacity. If you’re using the Order Management license included with D2C Commerce, these order capacity fields aren’t available.
        
        - Track Fulfillment Order Capacity—To track the location’s capacity, set this option to true. The values of Fulfillment Order Capacity and Assigned Fulfillment Order Count are then used to determine if the location has available capacity.
        - Fulfillment Order Capacity—Maximum number of orders that can be assigned to the location. If this value is null, the location’s capacity is unlimited.
        - Assigned Fulfillment Order Count—To define the time period associated with the maximum capacity for this location, set this value to a certain interval. For example, to track capacity per day, run an automated job that sets this value to 0 for each location at midnight of the location’s time zone.
    7. Save your changes.
    8. Repeat for each location.