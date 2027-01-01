---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acbba3f36f43f6b28c69355b23085007bc0b7e2392bd4b3d972766b5bbebdd0a
title: Time Off Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_time_off_territory_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cdcddd3d8e6e4f3808e78cc50a4c866fb206ffcf82daecd7d9f86425e4d4f90
description: Manage and govern how your users log their time away from their assigned territories. Configure time input modes and overlapping rules to ensure time-off entries align with business policies and prevent conflicts with planned activities.
products:
  - Life Sciences
release: "264"
---
# Time Off Territory

Manage and govern how your users log their time away from their assigned territories. Configure time input modes and overlapping rules to ensure time-off entries align with business policies and prevent conflicts with planned activities.

### Required Editions

Configure Time Off Territory to provide your users with flexible logging options, allowing them to record their time off using predefined slots or specific user-defined time ranges. Set up validation rules and working day settings to enforce consistent behavior while accommodating different operational needs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[Get Your Org Ready for Time Off Territory](https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_get_your_org_ready.htm&release=264.0.0&type=5)**  
    Before using Time Off Territory, configure the necessary validation settings, downtime categories and business hours. These prerequisites ensure time-off entries align with your working hours, prevent scheduling conflicts, and maintain a consistent scheduling experience.
- **[Configure Time Input Modes and Time Slots](https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_configure_time_slot_intervals.htm&release=264.0.0&type=5)**  
    Define how your users log time for Time Off Territory events. You can standardize intervals such as Morning or Full Day to simplify multi-day entries. Based on your configuration, users log their time off using predefined slots, specific date and time ranges, or a hybrid mode.
- **[Configure Time Off Territory Rules](https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_configure_rules.htm&release=264.0.0&type=5)**  
    Control how Time Off Territory (TOT) events interact with other activities. These rules determine whether TOT events can be created alongside other activities, helping prevent scheduling conflicts and ensuring alignment with organizational policies. You can also configure the TOT rules for custom downtime categories.
- **[Configure Working Days Calculation for Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_configure_working_days_calculation_for_activity_plans.htm&release=264.0.0&type=5)**  
    Define how working days are calculated for activity plans based on business hours, holidays, and Time Off Territory (TOT) events. These org-level settings define how TOT types are used for the working days calculation and ensure that they are included in the batch job used for recalculating working days.