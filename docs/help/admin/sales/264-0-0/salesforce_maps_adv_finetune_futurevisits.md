---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85f823a1bce59132fc1f2880d2194401f138cc1c61f90cb7002874f9fde3aed9
title: Optimize Visits for the Future in Salesforce Maps Advanced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_finetune_futurevisits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_futurevisits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6e9ed0e588bcfa8c81c93720ac5b328230fda9b64a259cb76b040f737e481f2
description: After updating your active visit plan, push the changes to your reps' schedules on a future date to avoid disturbing their near-term visit schedule.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Optimize Visits for the Future in Salesforce Maps Advanced

After updating your active visit plan, push the changes to your reps' schedules on a future date to avoid disturbing their near-term visit schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

When you optimize your reps' schedules, Salesforce Maps Advanced creates another visit on a future date for an incomplete past visit.

1. From the App Launcher, find and select **Maps Advanced Visit Plans**.
2. On the Visit Plans page, edit an active visit plan, then save it.
3. On the Visit Plans page, next to the active visit plan, select **Plan Visits**.
4. In Plan My Visits, select the date in the future when you want to apply your visit plan changes to your reps' calendars, and then click **Plan**.
    
    ![Visit Plans page shown with Plan Visits selected on a visit plan.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/salesforce_maps_advanced_future_optimizations.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_example.png)

Example

You update a visit window for a quarterly visit plan for your pharmaceutical reps. You want to update your reps' schedules but you don't want to disrupt this week's schedule. In Plan My Visits, you select next Monday. After you click **Plan**, you regenerate (optimize) routes now, but only update reps' schedules for next Monday and beyond.