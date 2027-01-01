---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64025f95c4240377573bbc6cf09c3cff9b70885c55309295edee82f27253f2c2
title: Define Required Visit Plan Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be3bc12a6657b549fa8cfe600301d6521722431d282fe98566dada8984718fcb
description: In Salesforce Maps Advanced, set the route planning period and the number of routes to include when you generate routes. Also, specify how often to regenerate (optimize) routes during the planning period.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Define Required Visit Plan Settings

In Salesforce Maps Advanced, set the route planning period and the number of routes to include when you generate routes. Also, specify how often to regenerate (optimize) routes during the planning period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. Confirm that you've enabled scheduled batches in Setup. If they're not enabled, then the optimization batches you specify in step 6 don’t run, even when they're shown as enabled in your visit plan.
2. On the Maps Advanced Visit Plans tab, in the New Plan wizard, click **Define Visit Plan Settings**.
3. On the Define Visit Plan Settings page, specify the start and end dates for this visit plan’s timeframe. Your visit plan can span 3 months.
    
    ![Define Visit Plan Settings page showing start and end dates, routes to include in optimizations, and scheduled batches.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/visitsettings.png)
4. If you want the visit plan to generate routes for the same amount of time after the end date, select **Restart Visit Plan After its End Date**.
    
    For example, your visit plan timeframe is 90 days. At the end of 90 days, the visit plan timeframe starts a new 90-day period. This 90-day rollover occurs until you deactivate the visit plan.
5. Under Number of Routes to Include in Optimizations, select the number of weeks or months worth of routes to generate during each optimization.
    
    Salesforce recommends that this time value matches the visit plan duration.
    
    For example, use this feature if you want your reps to see 2 weeks of routes, but your visit plan timeframe is for 3 months.
6. Schedule optimization batches to send and receive data to Salesforce Maps Advanced routing. At the frequency and time that you select, Salesforce Maps Advanced updates route and schedule data in your visit plan.
    
    For example, you generated routes for your reps last Friday. On Monday, one of your reps decides to take off Tuesday and marks it on the schedule. Because you scheduled optimization batches to run every Monday, routes are automatically updated to move that rep's Tuesday visits to another day.
7. Click **Next**.
    
    Additional Options appears in the visit plan wizard.

#### See Also

- [Keep Salesforce Data up to Date](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_batch.htm&release=264.0.0&type=5 "Schedule batches to send and receive data to Salesforce Maps Advanced routing.")