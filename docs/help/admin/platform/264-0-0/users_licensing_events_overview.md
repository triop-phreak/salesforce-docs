---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58d0a466d5a9f11d6d60ac40a2c117e74e08066e42d5fccb743e13a0c874d056
title: Licensing Events Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_licensing_events_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_licensing_events_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 674e4ce0fcd4b9a21ee595edbbabbef5f2ec37ad8a3ab214e943446486d952c5
description: Provisioning new licenses and similar licensing events can delay your org’s ability to process other requests. The Licensing Events feature puts you in control of when licensing events occur. You can specify your busiest hours and dates as blockout periods so that licensing events occur outside these time frames. Additionally, if a licensing request comes in during a blockout period, Salesforce notifies you and you can override the blockout.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Licensing Events Overview

Provisioning new licenses and similar licensing events can delay your org’s ability to process other requests. The Licensing Events feature puts you in control of when licensing events occur. You can specify your busiest hours and dates as blockout periods so that licensing events occur outside these time frames. Additionally, if a licensing request comes in during a blockout period, Salesforce notifies you and you can override the blockout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions</td></tr></tbody></table>

For example, to view contracts, a user needs the Read permission on contracts. To assign a given permission to a user, that user’s license (or licenses) must support the permission. Multiple licenses can support a single permission.

1. Use **blockout hours** to specify periods within a 24-hour window when your organization experiences the highest demand and activity. For example, a restaurant owner configures blockout hours during lunch and dinner rushes.
2. Use **blockout dates** to specify periods of increased activity that extend beyond a 24-hour window. For example, a financial services company specifies blockout dates at the end of the fiscal quarter or fiscal year.

- **[Enable the Licensing Events Feature](https://help.salesforce.com/s/articleView?id=platform.users_license_enable_licensing_events_feature.htm&release=264.0.0&type=5)**  
    Control when licensing events occur by specifying peak business hours and heavy traffic periods to optimize licensing event timing.
- **[Set Blockout Hours and Blockout Dates](https://help.salesforce.com/s/articleView?id=platform.users_licensing_set_blockout_hours_and_dates.htm&release=264.0.0&type=5)**  
    After you enable the feature, you can specify blockout hours and blockout dates. You can set hours, dates, or both. You can change these settings or opt out at any time.
- **[Override Blockout Hours or Dates](https://help.salesforce.com/s/articleView?id=platform.users_licensing_override_blockout_hours_or_dates.htm&release=264.0.0&type=5)**  
    If a licensing request comes in during a blockout period, Salesforce notifies you and you can override the blockout. For example, if you designate blockout hours from 9:00 AM to 5:00 PM, Salesforce downloads events during this time but doesn’t apply them until the blockout period ends. If you want to apply an event at 2:00 PM, you can override the blockout period.
- **[Look Up Licensing Event History in Setup Audit Trail](https://help.salesforce.com/s/articleView?id=platform.users_licensing_look_up_licensing_event_history_in_setup_audit_trail.htm&release=264.0.0&type=5)**  
    When a licensing event is triggered for your org, a corresponding entry is added to the Setup Audit Trail page. With Licensing Events enabled, standard entitlement delivery continues as usual, but an additional row is recorded for any license application—whether manual or occurring outside designated blockout periods.