---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1a9694b810dceb40b1efae59dc24e3736a7aeb25db8e8d5a8f338cff68b94fc
title: Review Default Settings for Scheduling and Dispatch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/field_service_go_scheduling_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.field_service_go_scheduling_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 715370bd804528600474a498030d023dcb38eca8ed63ad10b370645751ca1b8c
description: Start your field service implementation by understanding the default, out-of-the-box logic that drives scheduling and dispatch.
products:
  - Field Service
release: "264"
---
# Review Default Settings for Scheduling and Dispatch

Start your field service implementation by understanding the default, out-of-the-box logic that drives scheduling and dispatch.

 
| Deployment Step | Description of Step (Object/Perms/Config) |
| --- | --- |
| Schedule Appointments from a Record | Use the “Book Appointment or Candidates” action to schedule service appointments for work orders, work order line items, accounts, assets, leads, opportunities, and from the service appointment record. |
| Schedule Appointments from the Classic Dispatch Console | Use the “Mass Schedule” action or add service appointments onto the Gantt to schedule service appointments from the Field Service Classic Dispatch Console. |
| Schedule Appointments Automatically | Use Auto Schedule to find the best available time slot based on your scheduling policy. |
| Prevent Scheduling Overlaps | Use Drip Feed to wait for a service appointment to be completed before scheduling another. |
| Handle Emergency Appointments | To dispatch work immediately during an emergency, use the Emergency action on a service appointment to see the closest technicians on a map. |