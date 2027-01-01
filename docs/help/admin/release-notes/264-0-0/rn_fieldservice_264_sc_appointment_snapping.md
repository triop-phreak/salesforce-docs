---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97fda5a68d1bac7679420eeb842b880f6d8a01044f72c8da0ca0a986c30eb679
title: Fine-Tune Schedules on the Gantt with Appointment Snapping and Duration Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_sc_appointment_snapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_sc_appointment_snapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 889012b9aba7243235108297468f42a7f49a48316509bbd1a847a5e8cb4f17d9
description: Drag an appointment from the Gantt, appointment list, or map, and it aligns with the adjacent appointment on the Gantt, so you can schedule appointments back-to-back without leaving gaps. You can also resize a service appointment or resource absence by dragging its start or end edge directly on the Gantt, instead of opening the record to update times. A live tooltip shows the updated start or end time as you drag, and changes snap to your Gantt’s active grid settings to keep schedules aligned. Edits to locked, pinned, or overlapping items run against your scheduling rules to guard against double-bookings and policy violations.
products:
  - Cross Cloud
release: "264"
---
# Fine-Tune Schedules on the Gantt with Appointment Snapping and Duration Adjustments

Drag an appointment from the Gantt, appointment list, or map, and it aligns with the adjacent appointment on the Gantt, so you can schedule appointments back-to-back without leaving gaps. You can also resize a service appointment or resource absence by dragging its start or end edge directly on the Gantt, instead of opening the record to update times. A live tooltip shows the updated start or end time as you drag, and changes snap to your Gantt’s active grid settings to keep schedules aligned. Edits to locked, pinned, or overlapping items run against your scheduling rules to guard against double-bookings and policy violations.

**Where:** This change applies to the Scheduling Console in Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions with Field Service.

**When:** This feature is available in the Scheduling Console starting August 24, 2026.

**How:** From Scheduling Console Settings, set the snap interval in minutes. Then, from the Scheduling Console’s Preferences, dispatchers can turn on the snapping behavior for the Gantt.

#### See Also

- [_Salesforce Help_: Features of the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_features.htm&type=5&language=en_US)
- [_Salesforce Help_: Customize the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_customize_settings.htm&type=5&language=en_US)
- [_Salesforce Help_: Actions in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_actions.htm&type=5&language=en_US)