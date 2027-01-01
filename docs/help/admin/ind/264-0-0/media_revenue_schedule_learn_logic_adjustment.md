---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4142ebd3f334e8446d5f68950a0d960eee40227fb7349d02bbd4131c89a491c9
title: Adjusted Amount Calculation Logic for Revenue Schedules for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_learn_logic_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_logic_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac31b3930f62bf7131f085d409192157562c84330404af87b99190b5bd2ba9b5
description: When orders are executed, the actual amounts can differ across months. Based on either of the booked, delivered, and billed amounts from previous months, the sales team can automatically get the adjusted amounts for the future schedules. Learn about how adjusted amount is calculated in different scenarios.
products:
  - Media
release: "264"
---
# Adjusted Amount Calculation Logic for Revenue Schedules for Media

When orders are executed, the actual amounts can differ across months. Based on either of the booked, delivered, and billed amounts from previous months, the sales team can automatically get the adjusted amounts for the future schedules. Learn about how adjusted amount is calculated in different scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## How is Adjusted Amount Calculated in Different Scenarios?

For an opportunity product, the aggregate actual amount from previous schedules determines the adjusted amount for future schedules. The actual amount calculation can be based on either of these standard fields: Booked Amount, Delivered Amount, or Billed Amount. The aggregate actual amount is deducted from the total budget of the opportunity product and the remaining budget is considered the adjusted amount. The adjusted amount is divided among the future schedules based on the revenue split type of the opportunity. In case of equally split schedules, the adjusted amount is split among the remaining schedules equally. For prorated schedules, the adjusted amount is split among schedules based on the number of days in each schedule.

 
| Business Scenario | Adjusted Amount |
| --- | --- |
| The $600 budget for an opportunity product is split equally among three broadcast calendar-based schedules with each schedule having a budget of $200. In the first schedule, the billed amount is $250 and the adjusted amount is calculated based on the billed amount. | Adjusted amount for the second and third schedules are $175. |
| The $600 budget for an opportunity product is split in proration among three broadcast calendar-based schedules with each schedule having a budget of $295.08, $275.41, and $29.51. In the first two schedules, the billed amount is $300 and $275, and the adjusted amount is calculated based on the billed amount. | Adjusted amount for the third schedule is $25. |

![Adjusted amount for a broadcast calendar-based revenue schedule with equal
budget split](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Adjusted amount for a broadcast calendar-based revenue schedule with equal budget split ![Adjusted amounts for broadcast calendar with equal split logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_component_adjusted_broadcast_equal_example.png)

![Adjusted amount for a Gregorian calendar-based revenue schedule with prorated
budget split](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Adjusted amount for a Gregorian calendar-based revenue schedule with prorated budget split ![Adjusted amounts for broadcast calendar with proration split logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_component_adjusted_broadcast_proration_example.png)

## Can Adjusted Amount be Calculated Based on a Custom Field?

Adjusted amounts can be calculated on the basis of a custom Currency data type field on the Opportunity Line Item Schedule Actual object. For example, if your sales team wants to calculate adjusted amounts based on the actual amounts paid by the advertiser across schedules, the admin can add the Paid Amount field to the Opportunity Line Item Schedule Actual object and set the custom field as the basis for adjusted amount calculation. To learn about how to set a custom field for adjusted amount calculation, see [Set Default Preferences for Revenue Schedule for Media](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_config.htm&release=264.0.0&type=5 "Admins can decide the default selections and behavior of the Revenue Schedule component. These default help sales teams generate and manage revenue schedules with minimal clicks. The defaults that admins configure are applicable for everyone who uses the Revenue Schedule component.").