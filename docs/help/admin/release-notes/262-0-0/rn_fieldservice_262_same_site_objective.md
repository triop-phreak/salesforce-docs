---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbac10787fb1a4423852a54829340f06622cc2dbff1e399bf659517d6fcfb887
title: Improve Routing Quality with the Enhanced Same Site Service Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fieldservice_262_same_site_objective.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_262_same_site_objective.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f691a87e75184e3588067c497763c2c0aa6d9dcc70eb4016c278be5b6f3adb86
description: Maximize productivity and reduce travel time by defining how service appointments are grouped at a single location. You can now choose between grouping appointments within a close vicinity of up to one second of travel time or grouping only those with identical coordinates. Exact location matching ensures that mobile workers complete all service appointments at a specific location, such as a single building, before moving to appointments at a nearby building. This capability is specific for complex sites such as campuses or farms, where multiple appointments exist without traditional connecting roads. Previously, in such scenarios, the objective treated all nearby buildings as a "same site" due to zero travel time, potentially resulting in "zigzag" routing between adjacent structures on a campus or farm.
products:
  - Cross Cloud
release: "262"
---
# Improve Routing Quality with the Enhanced Same Site Service Objective

Maximize productivity and reduce travel time by defining how service appointments are grouped at a single location. You can now choose between grouping appointments within a close vicinity of up to one second of travel time or grouping only those with identical coordinates. Exact location matching ensures that mobile workers complete all service appointments at a specific location, such as a single building, before moving to appointments at a nearby building. This capability is specific for complex sites such as campuses or farms, where multiple appointments exist without traditional connecting roads. Previously, in such scenarios, the objective treated all nearby buildings as a "same site" due to zero travel time, potentially resulting in "zigzag" routing between adjacent structures on a campus or farm.

**Where:** This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

**How:** In Setup, go to Field Service Settings and verify that Field Service Enhanced Scheduling and Optimization is enabled. Add the Same Site service objective to your scheduling policy from the Customize Scheduling Policies page in Guided Setup or the Scheduling Policy Objectives related list on a policy. Add the Use Exact Location field to your Same Site service objective page layout. To use exact latitude and longitude location matching, select **Use Exact Location**. If deselected (default), all locations with zero travel time are grouped together.

#### See Also

- [_Salesforce Help_: Same Site Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_same_site.htm&type=5&language=en_US)
- [_Salesforce Help_: Create and Manage Field Service Scheduling Policies](https://help.salesforce.com/s/articleView?id=sf.pfs_scheduling.htm&language=en_US)