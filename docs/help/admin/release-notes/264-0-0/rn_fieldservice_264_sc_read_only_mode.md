---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ce6a0079f6763f79d04a1d20f11fdd90306edcc13040e79ee4e46508ba82b89
title: Extend Scheduling Console Access to More Users Without Compromising Schedule Integrity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_sc_read_only_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_sc_read_only_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0515e2f98a7e1ef02d016389383c9359e128353f188995cf116675694257fb1
description: Give certain dispatchers visibility into the Scheduling Console without the risk of unintended changes. Users with read-only access can view appointments, resources, and the map, but can’t create, edit, reschedule, or delete anything. A persistent Read-Only badge reminds them of their access level.
products:
  - Cross Cloud
release: "264"
---
# Extend Scheduling Console Access to More Users Without Compromising Schedule Integrity

Give certain dispatchers visibility into the Scheduling Console without the risk of unintended changes. Users with read-only access can view appointments, resources, and the map, but can’t create, edit, reschedule, or delete anything. A persistent Read-Only badge reminds them of their access level.

**Where:** This change applies to the Scheduling Console in Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions with Field Service.

**When:** This feature is available in the Scheduling Console starting November 13, 2026.

**How:** Remove all of the permissions that give the dispatcher edit access.

#### See Also

- [_Salesforce Help_: Work in the Field Service Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_parent.htm&type=5&language=en_US)