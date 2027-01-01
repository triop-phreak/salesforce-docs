---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a717025bbccb0d8f9520fbb0e87f7201ecf67470a08ee49cb48f845bc32c0330
title: Get More Precise Travel Time Calculations with Upgraded EU Maps Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_fieldservice_260_maps_data_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_260_maps_data_update.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49c014140108e77de44dd7eaba4af8fd7a40bd0dfb3a644eb978427151de2b3d
description: Improve schedule efficiency and reliability with enhanced Maps data for more accurate routing and travel time estimations that better reflect real-world traffic patterns. Field Service Maps data for EU customers now incorporates travel speed fluctuations throughout the day. With travel times typically increasing during peak periods, this granular update ensures your schedule is grounded in reality, reducing late arrivals and providing a more stable day of service.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Get More Precise Travel Time Calculations with Upgraded EU Maps Data

Improve schedule efficiency and reliability with enhanced Maps data for more accurate routing and travel time estimations that better reflect real-world traffic patterns. Field Service Maps data for EU customers now incorporates travel speed fluctuations throughout the day. With travel times typically increasing during peak periods, this granular update ensures your schedule is grounded in reality, reducing late arrivals and providing a more stable day of service.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

**When:** This update rolls out starting **February 12, 2026**. Completion is expected within 24 hours but may take up to 48 hours.

**Why:** To improve routing accuracy, the map data repository now accounts for variable travel speeds, such as during rush hour, which can increase travel time estimates on average by up to 10%. While most travel times increase, some specific routes can show decreased travel times compared to previous averages due to more granular data.

**How:** This update is automatically applied to organizations using Point-to-Point Predictive Routing in the EU. Travel calculations for service appointments already on your schedule can change, creating overlaps, rule violations, or brief periods of idle time. To resolve these conflicts, use a fix overlaps feature, or run Global, In-Day, or Resource Optimization.

#### See Also

- [_Salesforce Help_: Set Up Routing for Travel Time Calculations](https://help.salesforce.com/s/articleView?id=service.pfs_streetlevelrouting.htm&language=en_US)
- [_Salesforce Help_: Manage Field Service Scheduling Overlaps](https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps_parent.htm&language=en_US)
- [_Salesforce Help_: Optimize Your Schedule from the Field Service Dispatcher Console](https://help.salesforce.com/s/articleView?id=service.pfs_optimize_dispatcher.htm&language=en_US)
- [_Salesforce Help_: Optimize Today’s Field Service Schedule](https://help.salesforce.com/s/articleView?id=service.pfs_in_day_optimization.htm&language=en_US)
- [_Salesforce Help_: Optimize a Single Field Service Resource’s Schedule](https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&language=en_US)