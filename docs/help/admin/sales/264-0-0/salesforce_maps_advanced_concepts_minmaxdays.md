---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7baca13fc0fbc57a629ef0c9f938fdb50cffef1f1b1049064ae54493d40ab1fe
title: Days Between Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_advanced_concepts_minmaxdays.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_advanced_concepts_minmaxdays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54b7867bb098a7eab5fab62a605b1386ba5b47a5035228b1e39482d1aff1b27d
description: Learn how Salesforce Maps Advanced determines the dates for customer visits by using minimum and maximum days between visits.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Days Between Visits

Learn how Salesforce Maps Advanced determines the dates for customer visits by using minimum and maximum days between visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

Minimum and maximum days between visits, or visit frequency, determine when the next customer visit occurs. When you create a visit plan, you specify the visit frequency by entering the number of days or by specifying object fields containing the number of days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_example.png)

Example During a 3-month planning period, your account requires three visits, or one a month. You divide the total days in the period (90) by the number of expected visits (3) to get 30 days maximum between visits. In your visit plan, you specify the maximum days between visits as 30. To increase the likelihood of visits occurring within those 30 days, you set the minimum days between visits as 27.

To adhere to the minimum and maximum days between visits, we see that the rectangles show when visits can occur. The circles show the days that Salesforce Maps Advanced scheduled the visits.

![A 60-day calendar with three days circled and two visit windows shown by rectangles.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/minmax_days.png)

#### See Also

- [Specify Visit Frequency, Duration, and Visit Windows](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_datasets_create_requirements.htm&release=264.0.0&type=5 "In Salesforce Maps Advanced, specify your visit requirements manually or get them from fields in a routable object.")
- [Create Shared Visit Windows for Individual Routable Object Records](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_visitwindows.htm&release=264.0.0&type=5 "Help your sales reps save time and honor customers’ visit windows by creating shared visit windows for chains and franchises. For example, as a sales and service operations manager, you create windows in Salesforce Maps Advanced that restrict visits to begin and end during certain time frames. Your reps apply those visit windows to the accounts that they sell to and serve.")
- [Set Up Visit Window Selection for Specific Routable Object Records](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_visitwindows_lookup.htm&release=264.0.0&type=5 "Make it easy and intuitive for your reps to link a visit window to a customer by creating a lookup relationship and a menu option on the record page layout. If reps don't set visit windows at the record level, then Salesforce Maps Advanced uses the visit window in the visit plan when generating routes.")