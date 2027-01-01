---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e7306df1016e6465d93cd2a36b2b1e98e7569fb46dbcf7380298a8c3e8b7404
title: Data Setup for Advertising Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_learn_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_learn_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd4d691b0c62a6a12f221a869b99169d68e6bfd83c5b8a9bdbb6b427e1ee5869
description: Create records for the advertising inventory calendar by updating the objects with the required data.
products:
  - Media
release: "264"
---
# Data Setup for Advertising Inventory Management

Create records for the advertising inventory calendar by updating the objects with the required data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

The calendar draws information from these objects:

- **Ad Space**
    
    The Ad Space object stores the information about an ad inventory item, such as related product, media type, media channel, applicable ad space, eligible creative size, and eligible targeting value.
- **Ad Space Capacity**
    
    The Ad Space Capacity object stores the information about an ad space's total capacity, and booked, reserved, and pitched counts for a specific time period.
- **Ad Space Capacity Allocation**
    
    The Ad Space Capacity Allocation object stores the information connecting an ad space with the transaction it's allocated to, along with the ad space's transaction allocation period, and quantity.
- **Unit of Measure**
    
    Unit of measure is the specific metric used for pricing and quantifying media products, such as a price per spot, per impression, or per duration.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)
    
    Important Make sure that the Unit of Measure code matches the pricing model value for the media product. To verify, open the Unit of Measure app from the App Launcher, and locate the Impressions record. Confirm that the unit code in the record is identical to the configured pricing model.

Here’s the diagram that illustrates the object relationships within advertising inventory management.

![The data model diagram for advertising inventory management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_ad_inv_mgmt_erd.png)