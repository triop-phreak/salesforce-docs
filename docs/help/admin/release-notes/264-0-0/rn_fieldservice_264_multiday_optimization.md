---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2923c2961f8554c582e98c42f22094b983d1a2ed8d0bbfff70aae829eddc6dc
title: Improve Productivity and Efficiency by Optimizing Multiday Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_multiday_optimization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_multiday_optimization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76c4c34002172b8c6d6dbd689ab5388cf6dea1a60f3fa748ba8289bff7209452
description: Reduce visits per asset, increase resource utilization, lower travel costs, and build reliable schedules without manual cleanup. The optimization engine can now shift and drop multiday appointments to align schedules with your business priorities. By dynamically adjusting multiday work alongside shorter appointments, the engine closes schedule gaps and reduces disruptions. Previously, the engine scheduled each appointment independently and locked multiday assignments after initial placement, limiting overall schedule quality.
products:
  - Cross Cloud
release: "264"
---
# Improve Productivity and Efficiency by Optimizing Multiday Service Appointments

Reduce visits per asset, increase resource utilization, lower travel costs, and build reliable schedules without manual cleanup. The optimization engine can now shift and drop multiday appointments to align schedules with your business priorities. By dynamically adjusting multiday work alongside shorter appointments, the engine closes schedule gaps and reduces disruptions. Previously, the engine scheduled each appointment independently and locked multiday assignments after initial placement, limiting overall schedule quality.

**Where:** This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

**Why:** In industries with asset-heavy operations—such as wind farm maintenance, solar installations, telecom rollouts, and utility repairs—manually managing long-cycle work can fragment schedules and increase travel and mobilization overhead. Optimized multiday scheduling helps maintain site continuity while remaining adaptable to other operational priorities. When you run optimization across a scheduling horizon, the engine groups work at the same site into one continuous block for a single worker. The engine then automatically consolidates new appointments into that cluster so the worker handles all site work during the same visit. If a high-priority emergency arrives and capacity is full, the optimizer drops lower-priority work while preserving site continuity on the remaining schedule, preventing schedule fragmentation.

**How:** In Setup, go to Field Service Settings and verify that Field Service Enhanced Scheduling and Optimization is enabled. To configure multiday logic, open the Field Service Admin app from the App Launcher. In the Field Service Settings tab, select **Scheduling**, and then select **General Logic**. Verify that your designated multiday checkbox field is correctly mapped.

#### See Also

- [_Salesforce Help_: Use Cases for Field Service Multiday Work Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_multiday_optimization.htm&type=5&language=en_US)