---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08d47a54e0e9d76f6574a99ef58bbe94aabc5a28c509a7ff2ac7134a7c737bf0
title: Read-Only Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_maintenance_mode_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_maintenance_mode_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccfaf39c2574ea6b1ded6a05904fa73de8656194408aaf5652f5310a3577b02a
description: Access to your data at a moment’s notice—even during our planned maintenance windows. To minimize interruption to your business, Salesforce gives users read-only access during splits, instance migrations, instance switches, pre-scripts, and certain other maintenance events.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Read-Only Mode

Access to your data at a moment’s notice—even during our planned maintenance windows. To minimize interruption to your business, Salesforce gives users read-only access during splits, instance migrations, instance switches, pre-scripts, and certain other maintenance events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong></td></tr></tbody></table>

## What to Expect in Read-Only Mode

When Salesforce is in read-only mode, you can navigate within the application and view and report on your business data. Activity reminders don’t occur, and Recent Items lists don’t update. Login history is still recorded for compliance purposes, but it isn’t reflected in your organization until a few minutes after the organization exits read-only mode.

During read-only mode, you can’t:

- Add, edit, or delete data
- Perform any actions in Salesforce that modify your Salesforce data. For example:
    - Post on Chatter
    - Use Chat
    - Refresh dashboards
    - Perform API write or edit actions
    - Perform bulk API read actions
    - Save new or edited reports
- Access the forecasts page

When your organization is in read-only mode, users see a banner at the top of their browser window:

![Read-only mode banner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/read_only_mode.png)

## When to Expect Read-Only Mode

The maintenance schedule posted on [trust.salesforce.com](https://trust.salesforce.com/) indicates whether each upcoming maintenance window includes read-only access. Planned maintenance windows vary in length depending on the level of maintenance needed. In addition, when users are notified two weeks before a planned maintenance window, the notification specifies whether the maintenance includes read-only access.

If you’d like to see how your organization works in read-only mode, contact Salesforce to have the testing option enabled in your sandbox organization.