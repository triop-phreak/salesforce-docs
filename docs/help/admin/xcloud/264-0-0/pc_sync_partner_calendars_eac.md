---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 397cbf023903439e72d0cc09a0ccfbaf06ed3f4938613e7a7d1025911758423e
title: Sync Partner Calendars with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_sync_partner_calendars_eac.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_sync_partner_calendars_eac.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f65653987cd048ff042b102aabf632bb6932bf0081cdd8b3deca6a7ce4202a98
description: Let partner users sync one personal Google or Microsoft calendar with Salesforce using Einstein Activity Capture (EAC). Admins set up EAC for Partner Central. Partners connect their own calendars. This topic also covers the limits to plan for.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Sync Partner Calendars with Einstein Activity Capture

Let partner users sync one personal Google or Microsoft calendar with Salesforce using Einstein Activity Capture (EAC). Admins set up EAC for Partner Central. Partners connect their own calendars. This topic also covers the limits to plan for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

## How Partner Calendar Sync Works

When a partner user connects a calendar, events sync two ways between the partner's calendar and your company's Salesforce org. Events that a partner creates or changes in the calendar sync to Salesforce. Events that are created or changed in Salesforce sync back to the calendar. If an event is edited in both places, the change made in the partner's calendar wins.

Salesforce matches synced events to existing records. Events with no match go to Unresolved Items. Synced events are visible to the people at your company who manage the partner's account. Events that the partner or an admin marks as private or excludes aren't synced, so they never reach your org.

## Who Does What

Setting up partner calendar sync takes an admin and each partner user.

- **Admins** set up EAC for Partner Central. The partner's calendar provider must match the provider that your EAC is configured for, Microsoft 365 or Google Workspace. Admins also add the Connected Account component to the Partner Central site where partners manage their calendars. See [Set Up Einstein Activity Capture for Partner Users](https://help.salesforce.com/s/articleView?id=xcloud.pc_set_up_eac_partner_users.htm&release=264.0.0&type=5 "Configure Einstein Activity Capture so that partner users can sync their calendars with Salesforce through your Partner Central site.").
- **Partner users** connect their own calendars from the Connected Account component, accept the data-sharing terms, and start syncing. Each partner user connects one calendar. See [Sync Your Calendar with Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.pc_sync_calendar_salesforce_partner.htm&release=264.0.0&type=5 "Connect your Google or Microsoft calendar in the partner portal to sync events two ways with your company's Salesforce org. Private and excluded events aren't shared.").

## Plan for the Limits

Partner EAC syncs calendar events only, not email. Salesforce reads all of a partner's calendar events, regardless of whether they belong to your company. Before you roll out calendar sync, review the limits and risks, including provider support, the one-org limit for each user, and the number of partner users that one org supports. See [Partner Calendar Sync Considerations](https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_considerations.htm&release=264.0.0&type=5 "Partner Einstein Activity Capture (EAC) syncs partner users' calendar events with Salesforce. Review its limits and risks before you set it up.").

- **[Calendar Scheduler for Partners](https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_partners.htm&release=264.0.0&type=5)**  
    Use external calendars to show partner availability when customers schedule appointments through an Experience Cloud site.
- **[Set Up Einstein Activity Capture for Partner Users](https://help.salesforce.com/s/articleView?id=xcloud.pc_set_up_eac_partner_users.htm&release=264.0.0&type=5)**  
    Configure Einstein Activity Capture so that partner users can sync their calendars with Salesforce through your Partner Central site.
- **[Sync Your Calendar with Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.pc_sync_calendar_salesforce_partner.htm&release=264.0.0&type=5)**  
    Connect your Google or Microsoft calendar in the partner portal to sync events two ways with your company's Salesforce org. Private and excluded events aren't shared.
- **[Partner Calendar Sync Considerations](https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_considerations.htm&release=264.0.0&type=5)**  
    Partner Einstein Activity Capture (EAC) syncs partner users' calendar events with Salesforce. Review its limits and risks before you set it up.