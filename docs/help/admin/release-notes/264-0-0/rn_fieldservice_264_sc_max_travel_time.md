---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aa2a339656c868018a44a33250712e5f426b58d9d9781a94f0371693384336b
title: Limit Which Travel Times Appear
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_sc_max_travel_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_sc_max_travel_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e32618c3d9ceec0dcde94c7367a8aeebd91a6bd0a52207b8bd4062404b5338a6
description: Hide travel times that exceed a time limit you set, or hide all travel times entirely. When travel time is hidden, the service appointment’s popover indicates that it’s hidden because it’s more than the configured limit.
products:
  - Cross Cloud
release: "264"
---
# Limit Which Travel Times Appear

Hide travel times that exceed a time limit you set, or hide all travel times entirely. When travel time is hidden, the service appointment’s popover indicates that it’s hidden because it’s more than the configured limit.

**Where:** This change applies to the Scheduling Console in Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions with Field Service.

**When:** This feature is available in the Scheduling Console starting December 7, 2026.

**How:** In Scheduling Console Settings, under Scheduling Behavior, set **Maximum Travel Time (Hours)** to the longest travel time you want shown on the Gantt. Set the value to 0 to hide all travel times.

![A service appointment popover shows a message that travel time is hidden because it exceeds the configured limit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_264_fieldservice_sc_max_travel_time.png)

#### See Also

- [_Salesforce Help_: Work in the Field Service Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_parent.htm&type=5&language=en_US)