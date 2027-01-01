---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bc2056aac20a5bf4ee95158a5d0c3775dfb2a97660b1dd1df4aaec43d326b44
title: Use Polygons to Select Appointments Without Saving Them
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_sc_polygon_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_sc_polygon_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec88649bb82658d737196387dc76d74000bd8d973bd9358bd05752651bfb6535
description: Let dispatchers draw a polygon on the Scheduling Console map and use it right away to select every appointment inside it, even without permission to create or update polygons. From there, they can run bulk actions, such as unscheduling, bundling or unbundling, changing status, or any custom actions you’ve configured. Previously, that permission was required even for drawing a polygon. Now it’s required only for saving one for reuse.
products:
  - Cross Cloud
release: "264"
---
# Use Polygons to Select Appointments Without Saving Them

Let dispatchers draw a polygon on the Scheduling Console map and use it right away to select every appointment inside it, even without permission to create or update polygons. From there, they can run bulk actions, such as unscheduling, bundling or unbundling, changing status, or any custom actions you’ve configured. Previously, that permission was required even for drawing a polygon. Now it’s required only for saving one for reuse.

**Where:** This change applies to the Scheduling Console in Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions with Field Service.

**When:** This feature is available in the Scheduling Console starting December 7, 2026.

**How:** Remove the Polygons - create\\update custom permission from users who shouldn’t be able to save polygons.

#### See Also

- [_Salesforce Help_: Work in the Field Service Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_parent.htm&type=5&language=en_US)