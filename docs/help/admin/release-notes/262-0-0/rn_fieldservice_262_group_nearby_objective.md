---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43e7837e73f25480dcd557b72fcb779b143ae75cdabff6ceaed22c0477feb9b4
title: Boost Mobile Worker Efficiency by Grouping Nearby Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fieldservice_262_group_nearby_objective.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_262_group_nearby_objective.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f200a7b48a5704293549e33556f345c670331adcf5891c548d2982563b94d828
description: Make sure mobile workers maximize their presence in high-volume areas by completing all appointments within a specific area before moving to the next. The Group Nearby Appointments service objective is designed specifically for organizations with a large number of appointments per resource, where multiple workers typically start their day from the same home base location and cover the same geographical area. By prioritizing this objective, you eliminate redundant path overlap so that one mobile worker "owns" the area for the day, maximizing productivity. Previously, the scheduling engine prioritized the shortest overall travel time for individual appointments. This logic often resulted in mobile workers "picking up" appointments on the way to a cluster, which inadvertently caused the remaining appointments in that area to be split among multiple workers.
products:
  - Cross Cloud
release: "262"
---
# Boost Mobile Worker Efficiency by Grouping Nearby Service Appointments

Make sure mobile workers maximize their presence in high-volume areas by completing all appointments within a specific area before moving to the next. The Group Nearby Appointments service objective is designed specifically for organizations with a large number of appointments per resource, where multiple workers typically start their day from the same home base location and cover the same geographical area. By prioritizing this objective, you eliminate redundant path overlap so that one mobile worker "owns" the area for the day, maximizing productivity. Previously, the scheduling engine prioritized the shortest overall travel time for individual appointments. This logic often resulted in mobile workers "picking up" appointments on the way to a cluster, which inadvertently caused the remaining appointments in that area to be split among multiple workers.

**Where:** This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

**How:** In Setup, go to Field Service Settings and verify that Field Service Enhanced Scheduling and Optimization is enabled. Add the Group Nearby Appointments service objective to your scheduling policy from the Customize Scheduling Policies page in Guided Setup or the Scheduling Policy Objectives related list on a policy.

#### See Also

- [_Salesforce Help_: Group Nearby Appointments Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_group_nearby.htm&type=5&language=en_US)
- [_Salesforce Help_: Create and Manage Field Service Scheduling Policies](https://help.salesforce.com/s/articleView?id=sf.pfs_scheduling.htm&language=en_US)