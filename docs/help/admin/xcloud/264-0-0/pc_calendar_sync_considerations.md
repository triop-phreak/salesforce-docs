---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b27bd4498b1b434d78d6b0c50376aa49a20eb05b302efc1674949701959b94fd
title: Partner Calendar Sync Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_calendar_sync_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93e4b8a7af48b4440193d9c4a57c110bf989728a16d34f324abe1392b542e55e
description: Partner Einstein Activity Capture (EAC) syncs partner users' calendar events with Salesforce. Review its limits and risks before you set it up.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Calendar Sync Considerations

Partner Einstein Activity Capture (EAC) syncs partner users' calendar events with Salesforce. Review its limits and risks before you set it up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

## Event Access and Filtering

- Salesforce reads all calendar events, regardless of whether they belong to the current vendor. To reject events that aren't related to the current vendor's work, apply filters to the events. This capability isn't provided out of the box, so you must implement it yourself.
- If a partner uses a single calendar for multiple vendors, an event for another vendor might sync to the current vendor's org. This happens only when the event details match an existing record in that org, and it's unlikely.
- Private events don't support attendee sync or auto-relate.

## Supported Calendars and Accounts

- Partner EAC syncs calendar events only. It doesn't sync email.
- Microsoft 365 and Google Workspace are supported, but you can't mix providers in one org.
- Each user has one primary calendar. Email aliases aren't supported. Use the user principal name (UPN) only.
- A user can't sync across multiple orgs.
- Orgs that use Global Auth can't set up Partner EAC.

## Scale and Government Cloud Limits

- Partner EAC is designed for up to about 350,000 partner users in one org.
- Gov Cloud and Gov Cloud Plus can send data outside the authorization boundary.