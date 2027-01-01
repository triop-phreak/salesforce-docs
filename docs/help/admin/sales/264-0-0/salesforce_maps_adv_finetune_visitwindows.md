---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3adb7ed0d1921c830aa17be04adfe07863113b1ef5305adfd567842ee9ecf5e3
title: Create Shared Visit Windows for Individual Routable Object Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_finetune_visitwindows.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_visitwindows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46ece313cf5ed9180b00cb47cc01c10ee75ce81139e7ece7a45f16f5be6f4411
description: Help your sales reps save time and honor customers’ visit windows by creating shared visit windows for chains and franchises. For example, as a sales and service operations manager, you create windows in Salesforce Maps Advanced that restrict visits to begin and end during certain time frames. Your reps apply those visit windows to the accounts that they sell to and serve.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Create Shared Visit Windows for Individual Routable Object Records

Help your sales reps save time and honor customers’ visit windows by creating shared visit windows for chains and franchises. For example, as a sales and service operations manager, you create windows in Salesforce Maps Advanced that restrict visits to begin and end during certain time frames. Your reps apply those visit windows to the accounts that they sell to and serve.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. From the App Launcher, find and select **Maps Advanced Shared Visit Windows**.
2. Under Default Visit Windows, name and specify your shared visit window time frame.
    
    For example, you create a shared visit window for all Tossed Greens restaurant franchise locations. The franchises prefer visits that begin and end on weekdays between 9:00 AM to 11:00 AM or 2:00 PM to 5:00 PM.
    
    ![Shared Visit Windows page showing a new shared visit window created for Tossed Greens franchise restaurants.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/salesforce_maps_adv_window_visits_1.png)
3. Save your work.
4. To make it easy for your reps to select a shared visit window from an account record, create a lookup relationship with visit windows. Then create a custom menu option on the routable object and add it to the record page layout.
    
    For example, an account record has a custom menu option named Maps Advanced Visit Window (1). When the rep selects the option, shared visit windows appear. The rep selects a visit window to link to the account record (2).
    
    ![Shared visit window being selected from an account record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/salesforce_maps_adv_window_visits_2.png)

#### See Also

- [Set Up Visit Window Selection for Specific Routable Object Records](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_visitwindows_lookup.htm&release=264.0.0&type=5 "Make it easy and intuitive for your reps to link a visit window to a customer by creating a lookup relationship and a menu option on the record page layout. If reps don't set visit windows at the record level, then Salesforce Maps Advanced uses the visit window in the visit plan when generating routes.")
- [Days Between Visits](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_advanced_concepts_minmaxdays.htm&release=264.0.0&type=5 "Learn how Salesforce Maps Advanced determines the dates for customer visits by using minimum and maximum days between visits.")