---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d60f2771dec8ca50f723ed8be372bc5255336293c9161632ccc42652dea4179
title: Group Nearby Appointments Service Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_service_objectives_group_nearby.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_group_nearby.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28962b57a97e13e280fbd0557f9ce2461b829097df79c82247f717f57b21c08c
description: Use the Field Service Group Nearby Appointments service objective to reduce the number of mobile workers assigned to the same area on a given day. This objective ensures mobile workers maximize their presence in high-volume areas by completing all appointments within a specific area before moving to the next. It’s ideal for organizations with a large number of appointments per mobile worker, where multiple workers typically start from the same home base and cover the same geographical areas.
products:
  - Field Service
release: "264"
---
# Group Nearby Appointments Service Objective

Use the Field Service Group Nearby Appointments service objective to reduce the number of mobile workers assigned to the same area on a given day. This objective ensures mobile workers maximize their presence in high-volume areas by completing all appointments within a specific area before moving to the next. It’s ideal for organizations with a large number of appointments per mobile worker, where multiple workers typically start from the same home base and cover the same geographical areas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

This objective is supported only when you’re using Enhanced Scheduling and Optimization. Relevance groups isn’t supported for this objective.

By prioritizing this objective, the scheduling engine identifies geographical clusters so that a single worker manages the entire workload for a cluster, reducing inefficient "ad-hoc" stops in favor of dedicated area coverage. This clustering eliminates path overlap and maximizes productivity by ensuring one mobile worker "owns" the area for the day.

## When You’re Using Enhanced Scheduling and Optimization

The enhanced engine dynamically groups nearby appointments into geographic clusters based on location and proximity. The Group Nearby Appointments service objective applies a penalty equivalent to 120 minutes of travel for every service appointment (or resource absence) that falls outside a cluster. To use the Group Nearby Appointments objective effectively, you need to balance it with Minimize Travel, because these two goals can compete with each other.

The Minimize Travel objective operates on a standard scale of 120 minutes where every minute of travel is assigned a penalty based on the weight you provide. For example, if you assign Minimize Travel an objective weight of 1,000, the engine divides that weight by the 120-minute scale, resulting in a penalty of 8.33 points for every minute of driving.

To control how much extra driving you're willing to tolerate before the engine schedules an appointment outside a cluster, you must adjust the weight of the Group Nearby Appointments objective relative to the per-minute travel penalty. For example, if you’re willing to accept up to 10 extra minutes of driving to keep a worker in the same area, you calculate the weight by multiplying the per-minute travel penalty by your desired time threshold. Using the previous example, where the per-minute penalty is 8.33, set the Group Nearby Appointments weight to 83.3 (8.33 points × 10 minutes). By setting the weight to 83.3, or rounding up to 85 to create a slightly stronger preference, the engine prioritizes keeping a worker in the same area unless the travel savings from breaking the cluster exceeds 10 minutes.

At this setting, the engine keeps the worker in the same geographic area unless assigning the appointment outside the cluster reduces travel time by more than about 10 minutes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Like other scheduling objectives, weighting Group Nearby Appointments too heavily comes with a trade-off. Because the engine prefers a clean cluster per route, it can open an additional shift rather than pull a nearby appointment from another cluster into an existing shift, even if that appointment fits in the available time. This can increase the number of shifts (mobile workers) used, especially if you have more capacity than appointments.

## When You’re Not Using Enhanced Scheduling and Optimization

This service objective isn’t supported.

#### See Also

- [Manage Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&type=5&language=en_US)