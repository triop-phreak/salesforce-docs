---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d523fec59ea193341306af832d47cb86354f0c56de2bd009edb49be0b818c57
title: Manage Work Capacity in Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_workcapacitylimits.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_workcapacitylimits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40b523b75d2a56fac449eeea3ef55819186c04c990a959af3e34e4b248807235
description: Control the work performed by your workforce according to dynamic company priorities.
products:
  - Field Service
release: "264"
---
# Manage Work Capacity in Field Service

Control the work performed by your workforce according to dynamic company priorities. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Work capacity limits let you control the amount of work you can schedule for service resources. Limiting work capacity enables capacity reservation based on dynamic company priorities. Using capacity reservation can also help your company comply with its SLA, for example, by ensuring that maintenance tasks are performed regularly and not concentrated in one calendar period. Seeing as some work is seasonal, you might want to focus in the summer months on new installs and limit maintenance work to increase revenue. Or, during a recall or mandatory repairs when limit new installations to make more room for break-fix or maintenance type of work.

Limiting work capacity is done by adding thresholds that limit how many hours or what percentage of the total work capacity you can schedule for a specific service territory or a specific value of a service appointment attribute field in a service territory. The work on service appointments with a specific value of a service appointment attribute field is referred to as a workstream.

Limits define the maximum hours of schedulable capacity for a service territory or a specific workstream. For example, you can limit the total duration of new installation jobs scheduled in the New York territory to 100 hours per day during weekdays for the next two months. You can also limit maintenance jobs to 50 hours per day on Mondays. Or set the limit as a percentage of the total calculated available work capacity. For example, limit the installation jobs in Miami to 15% of the total calculated available time in Miami per day during the same time period. The limits are defined per day. Restrict limits to a date range or start on a specific date and be open-ended.

You can set a limit to the work capacity for a specific workstream. A workstream with a defined limit is called a limited workstream. For example, limiting the work capacity of service appointments for the Breakfix work type to 140 hours on a specific day in Los Angeles defines a limited Breakfix workstream. Use out-of-the-box service appointment attributes to define these limits or create custom attributes. For example, use work type categories.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This feature is available only with Enhanced Scheduling and Optimization.

- **[Set Up Field Service Work Capacity](https://help.salesforce.com/s/articleView?id=service.fs_work_capacity_setup.htm&release=264.0.0&type=5)**  
    Before you create work capacity limits, set up Work Capacity in Field Service. You can define a Limit Override policy for the work capacity limit and allow work to be scheduled, even when the limit set for that day was exceeded. You can also enable automatically sharing the work capacity object records (Work Capacity Limit, Work Capacity Availability, and Work Capacity Usage) with users according to the service territories they’re permitted to access. Work Capacity is also available in Experience Cloud sites. Set up the site to share information with relevant external users.
- **[Work Capacity Limits (WCL)](https://help.salesforce.com/s/articleView?id=service.fs_define_capacitylimits.htm&release=264.0.0&type=5)**  
    Capacity limits are defined per service territory, for a certain time resolution, and over a given open or closed-end date range. You can define the work capacity limit for the whole service territory or restrict it to a specific workstream according to your company’s business objectives.
- **[Work Capacity Availability Calculations](https://help.salesforce.com/s/articleView?id=service.fs_work_capacity_avail_calc.htm&release=264.0.0&type=5)**  
    Work capacity availability calculations enable setting limits on work capacity as a percentage of the total work capacity.