---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d73fd919e4222436b82b1fe18fe810ee30376b59f27d471803f4ce531c3290b2
title: Accelerate Service Arrival Times by Excluding Home Base Travel in Enhanced Scheduling and Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fieldservice_262_exclude_home_base_travel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_262_exclude_home_base_travel.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2590ca4acf9317bb8494db4f177926c9b216a7fa922381b66f062eb1abf3dc7a
description: Improve response speed and make sure the mobile worker with the shortest travel time to the site is dispatched, regardless of their home base location at the start or end of their shift. You can now exclude travel to home, travel from home, or both from the Minimize Travel service objective’s calculations when you’re using Enhanced Scheduling and Optimization. This capability is critical for high-urgency industries like Roadside Assistance and Ambulatory Services, where quick arrival to a site outweighs the additional travel time for a worker to return home. Previously, the engine calculated the total travel increase for the entire day—including the return trip home—which often penalized the closest mobile worker if their home base was far from the site. By excluding home travel, the engine focuses only on the travel between service appointments, ensuring the closest mobile worker is dispatched.
products:
  - Cross Cloud
release: "262"
---
# Accelerate Service Arrival Times by Excluding Home Base Travel in Enhanced Scheduling and Optimization

Improve response speed and make sure the mobile worker with the shortest travel time to the site is dispatched, regardless of their home base location at the start or end of their shift. You can now exclude travel to home, travel from home, or both from the Minimize Travel service objective’s calculations when you’re using Enhanced Scheduling and Optimization. This capability is critical for high-urgency industries like Roadside Assistance and Ambulatory Services, where quick arrival to a site outweighs the additional travel time for a worker to return home. Previously, the engine calculated the total travel increase for the entire day—including the return trip home—which often penalized the closest mobile worker if their home base was far from the site. By excluding home travel, the engine focuses only on the travel between service appointments, ensuring the closest mobile worker is dispatched.

**Where:** This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

**How:** In Setup, go to Field Service Settings and verify that Field Service Enhanced Scheduling and Optimization is enabled. In the Field Service admin app, create and manage service objectives from the Service Objectives tab. Then, add service objectives to a scheduling policy from the Customize Scheduling Policies page in Guided Setup or the Scheduling Policy Objectives related list on a policy. Add the **Exclude Travel To Home Base** and **Exclude Travel From Home Base** options to your Minimize Travel service objective page layout.

#### See Also

- [_Salesforce Help_: Minimize Travel Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_min_travel.htm&type=5&language=en_US)