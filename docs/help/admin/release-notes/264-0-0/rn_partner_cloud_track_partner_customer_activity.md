---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cbbdb12e0819cfa2f25ddbf5501c632925f7760e3d9eb96a615812bbe80138e
title: Track Partner Activity Across Customer Interactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_partner_cloud_track_partner_customer_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_partner_cloud_track_partner_customer_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c57543ae0b07be61bd1574aa5a9c4576e07a608f3a036165719ea331937afb2
description: Let customers view partner users' availability and book meetings with them directly. Calendar connections give channel managers more visibility into partner interactions with customers, improve partner productivity, and help communications comply with local regulations. Previously, partner users managed their schedules in personal tools, so channel managers couldn't track when or how often partners engaged with customers.
products:
  - Cross Cloud
release: "264"
---
# Track Partner Activity Across Customer Interactions

Let customers view partner users' availability and book meetings with them directly. Calendar connections give channel managers more visibility into partner interactions with customers, improve partner productivity, and help communications comply with local regulations. Previously, partner users managed their schedules in personal tools, so channel managers couldn't track when or how often partners engaged with customers.

**Where:** This change applies to Enterprise, Performance, Unlimited, and Agentforce 1 Sales editions.

**Who:** To enable calendar connections for partners, you need the PartnerEAC add-on license.

**How:** Assign the Partner EAC User permission set to Partner Portal users. In Einstein Activity Capture, create a Partner EAC configuration with all sync options disabled and locked, and then assign partner users to the configuration. Partners connect their Google Calendar or Microsoft Office 365 accounts through the portal. Einstein Activity Capture securely stores the OAuth tokens, which Salesforce Scheduler retrieves on demand to check partner availability when customers schedule meetings.

#### See Also

- [_Salesforce Help:_ Manage Partner Tracks](https://help.salesforce.com/s/articleView?id=xcloud.pem_manage_partnertracks.htm&language=en_US)