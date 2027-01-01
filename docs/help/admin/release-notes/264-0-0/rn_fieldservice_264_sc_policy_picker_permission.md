---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c14b4ab1b44a9a5266928345bc7eb428f3cec2ad9c2a6a594461f3e82a999102
title: Control Who Can Change the Scheduling Policy in the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_sc_policy_picker_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_sc_policy_picker_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 423656d8a24c5536c630b65d85449b48c399a6e47286c84c0a259f07ef6e4075
description: Decide which users can change the scheduling policy from the Gantt header in the Scheduling Console. Without the right access, users see the current policy but can’t change it.
products:
  - Cross Cloud
release: "264"
---
# Control Who Can Change the Scheduling Policy in the Scheduling Console

Decide which users can change the scheduling policy from the Gantt header in the Scheduling Console. Without the right access, users see the current policy but can’t change it.

**Where:** This change applies to the Scheduling Console in Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions with Field Service.

**When:** This feature is available in the Scheduling Console starting December 7, 2026.

**How:** Remove the Gantt - Enable Gantt Policy Picker custom permission from users who shouldn’t be able to change the scheduling policy.

![A scheduling policy dropdown on the Gantt header lists Customer First, Emergency, High Intensity, and Soft Boundaries.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_264_fieldservice_sc_policy_picker_permission.png)

#### See Also

- [_Salesforce Help_: Work in the Field Service Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_parent.htm&type=5&language=en_US)