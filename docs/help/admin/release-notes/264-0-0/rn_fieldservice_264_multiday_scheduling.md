---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af4fdf54e154c4e4bf3fce5c81633c537186022e63a7e54c92bc65bbeddfdea9
title: Seamlessly Book and Schedule Multiday Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_multiday_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_multiday_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3af51e3b5dc76706f225be3d531238b197279f3f17c667ef0802eff281d73c13
description: Increase productivity by booking and scheduling appointments that span multiple days. Enhanced Scheduling and Optimization services, including the Schedule, Get Candidates, Optimize, and Book Appointment actions, now fully support multiday appointments with arrival window commitments. For example, you can now book appointments for long installation jobs without needing workarounds. A maximum search horizon of 30 days is supported, and appointments must fit completely within that window to appear as available slots. For example, if you search a 30-day horizon for a 7-day appointment, slots in the last 6 days of the horizon don't appear.
products:
  - Cross Cloud
release: "264"
---
# Seamlessly Book and Schedule Multiday Service Appointments

Increase productivity by booking and scheduling appointments that span multiple days. Enhanced Scheduling and Optimization services, including the Schedule, Get Candidates, Optimize, and Book Appointment actions, now fully support multiday appointments with arrival window commitments. For example, you can now book appointments for long installation jobs without needing workarounds. A maximum search horizon of 30 days is supported, and appointments must fit completely within that window to appear as available slots. For example, if you search a 30-day horizon for a 7-day appointment, slots in the last 6 days of the horizon don't appear.

**Where:** This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Unlimited, and Developer editions with the Field Service managed package installed.

**How:** In Setup, go to Field Service Settings and verify that Field Service Enhanced Scheduling and Optimization is enabled. To book a slot, use the Book Appointment action on a service appointment record. If the action isn't available, add the Book Appointment quick action to your page layout.

#### See Also

- [_Salesforce Help_: Schedule Appointments from the Record Feed](https://help.salesforce.com/s/articleView?id=service.pfs_booking.htm&type=5&language=en_US)