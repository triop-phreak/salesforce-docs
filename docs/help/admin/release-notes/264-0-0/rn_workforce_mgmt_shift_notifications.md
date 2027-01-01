---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c65edc6831aedb9a8bb4d230b37989aed1e58c838174471ee06e014c170b06
title: Get Real-Time Notifications About Shift Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_workforce_mgmt_shift_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_shift_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80722211021308d45293d5a46e8834106fe295e7906332dd5ae7fcfb3854087f
description: Stay up to date with your schedule through real-time Shift Assigned, Shift Unassigned, Shift Starting Soon, and Clock Out Reminder notifications without requiring you to continually check your schedule.
products:
  - Cross Cloud
release: "264"
---
# Get Real-Time Notifications About Shift Changes

Stay up to date with your schedule through real-time Shift Assigned, Shift Unassigned, Shift Starting Soon, and Clock Out Reminder notifications without requiring you to continually check your schedule.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. Workforce Management is available for an additional cost as an add-on license.

**Who:** Users with the Workforce Engagement Agent permission set can receive shift change notifications.

**How:** Enable the **Workforce Notifications** org preference to create the workforce notification types and the Send Shift Notifications flow template. Create and activate a flow from the template, and configure notification delivery for the supported Salesforce desktop and mobile apps. Notifications are delivered when a shift is assigned or unassigned, about 15 minutes before a shift starts, and when a shift ends.