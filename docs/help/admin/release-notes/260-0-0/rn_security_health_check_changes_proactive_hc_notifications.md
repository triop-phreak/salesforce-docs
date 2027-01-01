---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5343d5ef57c6fb2a7ba8742d957021f6f2094dd887f0f7aaaf0896f6d51e7b9
title: Stay Secure with Proactive Health Check Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_health_check_changes_proactive_hc_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_health_check_changes_proactive_hc_notifications.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 832d7197cdcea1529a6f90e1bcf4dcfbae747fadc8554cbded26c0b879c8f3da
description: Configure who receives weekly notifications if your Health Check score decreases. These alerts keep admins informed without the need for manual monitoring.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Stay Secure with Proactive Health Check Notifications

Configure who receives weekly notifications if your Health Check score decreases. These alerts keep admins informed without the need for manual monitoring.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Effective April 15, 2026, notifications will be enabled by default for System Admins of Production orgs. To opt out, manually disable notifications via the Security Health Check settings in Setup.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions. GovCloud isn’t currently supported.

**Why:** This change alerts users to recent changes in their security posture.

**How:** From Setup, enter Health Check in the Quick Find box, then select Health Check. Turn on the Notify all System Admins toggle to send notifications to anyone with a System Administrator profile. Alternatively, use the Recipients lookup field to add individual users or external email addresses.