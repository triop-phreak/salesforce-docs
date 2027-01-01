---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b26031fff620368db37e91aee3025f6004fcd768e3eaa3c202f09010c5fe01c
title: Customize the Gantt in the Operations Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_ops_customize_gantt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_gantt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab2e2a5f4ab0488f9dbdee3d918f872353cfe1259bbf7598d22aa20504551173
description: Choose the hours, territories, shifts, and filters that control which service resources and appointments the Gantt shows.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Customize the Gantt in the Operations Console

Choose the hours, territories, shifts, and filters that control which service resources and appointments the Gantt shows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Customize the Gantt in these ways:

- [Configure Gantt view options](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_gantt.htm&release=264.0.0&type=5 "Define the hours to show on the Gantt, whether to show week numbers and weekends, and the first day of the week.") to control the hours, week numbers, weekends, and first day of the week.
- [Select service territories](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_gantt.htm&release=264.0.0&type=5 "Define which service territories to show on the Gantt.") to show on the Gantt.
- [Show shifts and operating hours](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_gantt.htm&release=264.0.0&type=5 "Select whether to show shifts and operating hours on the Gantt.") on the Gantt.
- [Filter the Gantt](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_gantt.htm&release=264.0.0&type=5 "Focus on the most relevant service appointments and resources by narrowing what the Gantt shows.") by appointment type, resource type, and skill.

## Configure Gantt View Options

Define the hours to show on the Gantt, whether to show week numbers and weekends, and the first day of the week.

1. Click the Settings icon and select **Gantt and Appointment List**.
2. Under **Gantt Display Times**, set the daily start and end times to show on the Gantt.
    
    The visible intervals adjust based on your selected resolution (1 Day, 2 Days, 3 Days, or 1 Week) to allow for space limitations when you show a longer date range.
    
    For example, when you set the Gantt resolution to 1 Day for a range of 8:00 AM to 5:00 PM, the Gantt shows hourly markers such as 8:00 AM and 9:00 AM. When you select 1 Week, the Gantt shows only two time markers, 6:00 AM and 12:00 PM. The 1 Week setting divides each day into four 6-hour blocks and places the 8:00 AM to 5:00 PM range across two of those blocks.
3. From **Gantt View Options**, select whether to show week numbers and weekends on the Gantt.
4. Select the first day of the week to show on the Gantt.
5. Save your changes.

## Select Service Territories to Show on the Gantt

Define which service territories to show on the Gantt.

1. Click the Settings icon and select **Service Territories**.
2. To list only the territories that you selected from the list, click **Show only selected**.
3. If you don't see the territories that you want to show, search for them.
4. Select the territories that you want to show.
5. Save your changes.

## Show Shifts and Operating Hours

Select whether to show shifts and operating hours on the Gantt.

Shifts appear only if your admin created them in your org.

1. Click the Settings icon.
2. Select **Show Shifts** to show shifts on the Gantt.
3. Select **Show Operating Hours** to show when you can schedule work for your resources and when you can't.
4. Save your changes.

## Filter the Gantt by Appointment Type, Resource Type, and Skill

Focus on the most relevant service appointments and resources by narrowing what the Gantt shows.

Advanced filtering options reduce visual noise and narrow the schedule to exactly what you need.

1. Click the Filter icon above the Gantt.
2. Click **Appointment Type** and select whether to show field or on-site appointments.
3. Click **Resource Type** and select whether to show people or assets.
4. Click **Skills**.
    1. From **Operator**, select **Must include** to show only resources that have all the skills. Select **Can include** to show resources that have at least one of the skills.
    2. From **Value**, search for and select skills.
5. Save your changes.
    
    The Gantt and Resources lists show the appointments and resources that match your filters.