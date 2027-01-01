---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f27c0da2a5cbe46ee4a360a90d4f2cd3550d3049109b4f8bd84b311881cf30f
title: Calendar Scheduler for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_calendar_sync_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 873e743110ed1974aa5dd4649d99e48a79dd181472fa5d048dc00eb84f4dd2d5
description: Use external calendars to show partner availability when customers schedule appointments through an Experience Cloud site.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Calendar Scheduler for Partners

Use external calendars to show partner availability when customers schedule appointments through an Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

Calendar sync connects a partner user's Google or Microsoft calendar to Salesforce through Einstein Activity Capture (EAC). Salesforce Scheduler uses the connected calendar to calculate appointment availability. When customers book appointments on an Experience Cloud site, the available time slots account for the partner user's external calendar commitments. Calendar sync reduces scheduling conflicts without showing customers the details of external events.

The calendar sync process involves three participants. A Salesforce admin configures EAC and Salesforce Scheduler. A partner user connects an external account from the Experience Cloud site. A customer then chooses an available appointment time. Each partner user connects their own account and grants EAC the access required by the email provider.

- **[Set Up Calendar Scheduler for Partners](https://help.salesforce.com/s/articleView?id=xcloud.pc_set_up_calendar_sync_partners.htm&release=264.0.0&type=5)**  
    Connect partner users' external calendars so that Salesforce Scheduler returns appointment times when partners are available.
- **[Add Connected Accounts to Your Partner Experience Cloud Site](https://help.salesforce.com/s/articleView?id=xcloud.pc_add_connected_accounts_partner_site.htm&release=264.0.0&type=5)**  
    Add the Connected Accounts component so that partner users can authorize Google or Microsoft accounts for Einstein Activity Capture calendar sync.
- **[Configure Einstein Activity Capture for Partner Calendar Sync](https://help.salesforce.com/s/articleView?id=xcloud.pc_configure_eac_partner_calendar_sync.htm&release=264.0.0&type=5)**  
    Create a dedicated configuration so that external partner users can connect their calendars for appointment scheduling.
- **[Configure Salesforce Scheduler for External Calendar Sync](https://help.salesforce.com/s/articleView?id=xcloud.pc_configure_scheduler_external_calendar_sync.htm&release=264.0.0&type=5)**  
    Include your partner users' connected external calendars when Salesforce Scheduler calculates available appointment times.
- **[Connect Your External Calendar from Your Partner Site](https://help.salesforce.com/s/articleView?id=xcloud.pc_connect_external_calendar_partner_site.htm&release=264.0.0&type=5)**  
    Connect your Google or Microsoft account so that customers see appointment times that reflect your current availability.