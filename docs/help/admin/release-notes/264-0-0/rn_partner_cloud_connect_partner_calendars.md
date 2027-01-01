---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 489846384a98d4347114125e201f4a16b3ceb0b4682e487957309264ab0598e6
title: Book Appointments on Partner Calendars with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_partner_cloud_connect_partner_calendars.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_partner_cloud_connect_partner_calendars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95fcdec8d3694ad2c84df80495b55097bfddc98a989ea1ef60e51d6db2dd5094
description: Give customers up-to-date appointment times by connecting partner users’ Google Calendar or Microsoft 365 calendars to Salesforce with Einstein Activity Capture. Salesforce Scheduler checks partners’ availability in real time and books appointments directly on their calendars. Partners authenticate once for a secure scheduling experience.
products:
  - Cross Cloud
release: "264"
---
# Book Appointments on Partner Calendars with Einstein Activity Capture

Give customers up-to-date appointment times by connecting partner users’ Google Calendar or Microsoft 365 calendars to Salesforce with Einstein Activity Capture. Salesforce Scheduler checks partners’ availability in real time and books appointments directly on their calendars. Partners authenticate once for a secure scheduling experience.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Agentforce 1 Sales editions.

**Who:** To enable calendar sync for partners, you need the PartnerEAC add-on license. Partner users need the Partner EAC User permission set to connect their external calendar accounts.

**How:** Assign the Partner EAC User permission set to partner portal users. In Einstein Activity Capture, create a Partner EAC configuration and assign partner users to it. Partners then connect their Google Calendar or Microsoft 365 accounts through the portal. Einstein Activity Capture securely stores the OAuth tokens, and Salesforce Scheduler retrieves them as needed to check availability when customers schedule meetings.

#### See Also

- [Connect Partner Users’ Calendars with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eac_prm_calendar_integration.htm&language=en_US)