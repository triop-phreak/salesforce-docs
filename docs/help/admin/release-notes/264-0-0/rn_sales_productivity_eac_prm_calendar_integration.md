---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c95e3591ac39b6a8e2558cab08449ff6ee2036781b1794c4a0debb2bd01451f
title: Connect Partner Portal Users' Calendars with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_productivity_eac_prm_calendar_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eac_prm_calendar_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a73361520c596b6b0953ef3bd44c8aa0b2a6ba945df08fc1fb94f6e780c0a01e
description: Partner Portal users can now connect their Google or Microsoft Office 365 calendars to Salesforce with Einstein Activity Capture. With this integration, customers can book appointments directly on partner calendars through Salesforce Scheduler, complete with real-time availability checks. Partners authenticate one time for a seamless and secure scheduling experience.
products:
  - Cross Cloud
release: "264"
---
# Connect Partner Portal Users' Calendars with Einstein Activity Capture

Partner Portal users can now connect their Google or Microsoft Office 365 calendars to Salesforce with Einstein Activity Capture. With this integration, customers can book appointments directly on partner calendars through Salesforce Scheduler, complete with real-time availability checks. Partners authenticate one time for a seamless and secure scheduling experience.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Sales, and Agentforce 1 Sales Edition.

**Who:** To turn on calendar sync for partners, you need the PartnerEAC add-on license. Partners Portal users need the PartnerEACUser permission set to connect their external calendar accounts.

**How:** Assign the PartnerEACUser permission set to Partner Portal users. Then, create a Partner EAC configuration in Einstein Activity Capture and assign partner users to this configuration. Your partners then connect their Google or Microsoft Office 365 accounts through the portal, and Einstein Activity Capture stores the OAuth token securely. Salesforce Scheduler retrieves tokens on demand to check partner availability during meeting scheduling.

#### See Also

- [Book Appointments on Partner Calendars with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=release-notes.rn_partner_cloud_connect_partner_calendars.htm&release=264.0.0&type=5 "Give customers up-to-date appointment times by connecting partner users’ Google Calendar or Microsoft 365 calendars to Salesforce with Einstein Activity Capture. Salesforce Scheduler checks partners’ availability in real time and books appointments directly on their calendars. Partners authenticate once for a secure scheduling experience.")