---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23f1649a46ab89819b534e463ba5d0458d2cb38735e11d781d504f995690d554
title: Keep Employees Informed During Incidents with Portal Broadcast Announcements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_broadcast_portal_announcements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_broadcast_portal_announcements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ef000135e7e9501704913401f71435fb38a5d9646a4796cba3aa3c787ec815
description: Reach employees where they already look for company news by sending incident broadcasts to your employee portals. Agents can now publish announcements to the announcements section of Experience Cloud sites. They can send them to everyone on the selected portals or only to chosen people and groups.
products:
  - Cross Cloud
release: "264"
---
# Keep Employees Informed During Incidents with Portal Broadcast Announcements

Reach employees where they already look for company news by sending incident broadcasts to your employee portals. Agents can now publish announcements to the announcements section of Experience Cloud sites. They can send them to everyone on the selected portals or only to chosen people and groups.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with IT Service Cloud.

**Why:** Keep employees informed without relying on email alone. Use the Portal channel alongside Email, In-App, Slack, and Teams, so agents can choose the best way to reach each audience from the same Start Broadcast window. Target an announcement to specific employees, partner users, and public groups, or send it to everyone on the selected portals. Delete an announcement when the incident is resolved so that outdated updates don't stay on the portal. Review what was sent on the incident's Communications tab.

**How:** Before you start, complete these prerequisites.

- Assign the ITSM portal permission set to employees.
- In Salesforce Go, on the Broadcast Communications page, turn on the Portal Notifications org preference.
- Republish your existing portals. This one-time step makes sure that the new component changes appear and aren't hidden by stale caching.
- For partner users, assign a permission set that gives Read access to Broadcast Communication, Broadcast Comm Audience, and Incident.

In Setup, open the Broadcast Communications flow and turn on **Portal** under **Channels**. On an incident or change request, agents click **Broadcast**, select the **Portal** tab, and choose one or more live portals that they're a member of. They then choose the recipients, enter a subject and message, and click **Done**.