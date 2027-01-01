---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f6910437f5eed722baaabbdb208cdf2bc73f993d82f5ccdc040934d1ddc46a6
title: Use Cases for Field Service Multiday Work Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_multiday_optimization.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_multiday_optimization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72cb9fa81ab0bb0cab30449a9dbdce528e56449badf821253a9b4bf2c16ba9ee
description: "Optimizing multi-day work alongside regular appointments has a direct impact on the KPIs that matter to asset-heavy field service organizations: fewer visits per asset, higher resource utilization, lower travel and mobilization cost, and schedules dispatchers trust without manual cleanup. During global and in-day optimization, the engine can schedule, move, or drop multiday work in order to improve the schedule quality. By dynamically adjusting multiday work alongside shorter appointments, the engine closes schedule gaps and reduces disruptions."
products:
  - Field Service
release: "264"
---
# Use Cases for Field Service Multiday Work Optimization

Optimizing multi-day work alongside regular appointments has a direct impact on the KPIs that matter to asset-heavy field service organizations: fewer visits per asset, higher resource utilization, lower travel and mobilization cost, and schedules dispatchers trust without manual cleanup. During global and in-day optimization, the engine can schedule, move, or drop multiday work in order to improve the schedule quality. By dynamically adjusting multiday work alongside shorter appointments, the engine closes schedule gaps and reduces disruptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Multiday work optimization is available with Enhanced Scheduling and Optimization.

Review the use cases to learn how schedule changes occur during multiday work optimization runs for a scenario with several assets, multiple service resources, and a mix of multiday maintenance appointments and shorter repair appointments across the week.

## Example 1: Group Same-Site Work Onto One Resource

When work includes both multiday planned maintenance work and short repair jobs for various assets, the goal is to ensure that each service resource finishes work on one asset before moving to the next. Optimization tries to group all appointments on a specific asset and schedule them consecutively to the same resource.

## Example 2: Fit a New Appointment Into an Existing Site Cluster

When work includes both multiday planned maintenance work and short repair jobs for various assets, the goal is to ensure that each service resource finishes work on one asset before moving to the next. Optimization tries to group all appointments on a specific asset and schedule them consecutively to the same resource.

## Example 3: Make Room for High-Priority Work

When a high-priority emergency appointment arrives midweek with every resource fully booked, dispatchers shouldn't have to manually rework the schedule to fit it in. Optimization can drop low priority multiday appointments if needed to fit the emergency.

## Considerations

- Multiday work optimization requires Enhanced Scheduling and Optimization.
- Multiday work optimization applies to global and in-day optimization. It doesn't apply to Appointment Booking, Get Candidates, Book Appointments, drag-and-drop, manual rescheduling, or Auto-Dispatch.
- Multiday work optimization in Resource Schedule Optimization (RSO) depends on the horizon optimized. Since in most cases, RSO is triggered on a short time period (for example, 2-3 days), multiday appointments have a limited timeframe to be optimized in.
- All existing multiday scheduling rules and considerations still apply. For example, a multiday service appointment can't span more than eight calendar weeks, and multiday service appointments can't be combined with complex work dependencies.

#### See Also

- [Enable Multiday Field Service Appointments](https://help.salesforce.com/s/articleView?id=service.pfs_multiday.htm&language=en_US)
- [Optimize Your Schedule from the Field Service Classic Dispatch Console](https://help.salesforce.com/s/articleView?id=service.pfs_optimize_dispatcher.htm&language=en_US)
- [Optimization in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_optimization_parent.htm&language=en_US)
- [Optimize Today’s Field Service Schedule](https://help.salesforce.com/s/articleView?id=service.pfs_in_day_optimization.htm&language=en_US)