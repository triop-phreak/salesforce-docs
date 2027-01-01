---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98cecbbaad7ef9bd746512c81a6b269aecbed9df4c93f4ce42d882356373f59d
title: Keep Problem, Change, and Release Communication Clear and Auditable with Ticket Comments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_service_ticket_comments_problem_change_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_ticket_comments_problem_change_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20a605187deade744a46d5541b651e58aa9d76a655cccce6d9bf452ca9a7b2d4
description: Give IT reps, requesters, and auditors a clean, trustworthy narrative on problems, change requests, and releases by separating deliberate human updates from system-generated activity. Ticket comments, previously limited to incidents and service requests, now extend to these records. Comments support rich text formatting, file attachments, inline images, and visibility controls.
products:
  - Cross Cloud
release: "264"
---
# Keep Problem, Change, and Release Communication Clear and Auditable with Ticket Comments

Give IT reps, requesters, and auditors a clean, trustworthy narrative on problems, change requests, and releases by separating deliberate human updates from system-generated activity. Ticket comments, previously limited to incidents and service requests, now extend to these records. Comments support rich text formatting, file attachments, inline images, and visibility controls.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with IT Service Cloud.

**Why:** Keep root cause analysis, change approval notes, and release coordination in one place, on the record they belong to. Use the same comment experience across the full ITSM lifecycle, from incident to release, so that teams don't have to learn a different approach for each record type. Use public comments to keep requesters and stakeholders informed, and private comments to keep internal discussion confidential.

**How:** In Lightning App Builder, add the **Ticket Comments** component to the Problem, Change Request, or Release record page. Set the default visibility for new comments, and choose whether to show absolute timestamps. Optionally, add the Problem Comment, Change Request Comment, or Release Comment related list so that users can add comments by clicking **New**. To notify users, configure a notification in the notification framework for when a comment is created or updated.