---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93093ef851e0d8258852d204558b549d10f2de55dd6ed32c06b962db1795c681
title: Catch SLA Breaches Before They Happen with Multichannel Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_entitlements_multichannel_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_entitlements_multichannel_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87252cc6083c9cd0d5b5430fb2878fe33ea10802f9f21f30fa956a33aa082cb6
description: Keep service reps, supervisors, and admins notified about SLA milestone events on cases, incidents, problems, work orders, and other Entitlement-based records through Slack, email, in-app notifications, and Microsoft Teams. Reps get alerts when a milestone approaches breach so they can act in time, and supervisors get looped in through team channels to step in when reps need help. Admins control which events trigger alerts, who receives them, and what each notification includes.
products:
  - Cross Cloud
release: "264"
---
# Catch SLA Breaches Before They Happen with Multichannel Alerts

Keep service reps, supervisors, and admins notified about SLA milestone events on cases, incidents, problems, work orders, and other Entitlement-based records through Slack, email, in-app notifications, and Microsoft Teams. Reps get alerts when a milestone approaches breach so they can act in time, and supervisors get looped in through team channels to step in when reps need help. Admins control which events trigger alerts, who receives them, and what each notification includes.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, and Unlimited editions. Entitlements must be enabled in your org. Slack and Microsoft Teams notifications require an add-on license in Professional edition, and the Service Cloud for Slack or Service Cloud for Teams app in all editions.

**Why:** Previously, milestone actions were limited to delayed, single-channel alerts triggered by time-based workflow rules. SLA alerts adds five event triggers so you can match alerts to how your team tracks milestones: Breach Approaching, SLA Breached, Milestone Completed, Record Reassigned, and Priority Changed. Every sent, failed, and opened notification is logged in Setup so you can audit delivery.

**How:** To set up milestone notifications, go to **Multi-Channel Notifications** under **Service Notifications** in Setup and create a notification for each scenario you want to alert reps about, such as a warning or a violation. Name the notification, set the reference object to the parent object, set the usage type to **SLA**, choose a channel such as **in-app console**, select a recipient, and write the title and body, using the merge field picker to pull in milestone, entitlement, and record details. **Activate** each notification when you're done. Then, attach your notifications to a milestone on an SLA policy.

#### See Also

- [_Salesforce Help:_ Set Up Multichannel Alerts for SLA Milestones](https://help.salesforce.com/s/articleView?id=service.sla_milestone_multichannel_alerts.htm&type=5&language=en_US)