---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1338f52b139505aa6d66a9c1041b7fc583029e71e0b4ed48af5a41c8fb51134
title: Look Up Licensing Event History in Setup Audit Trail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_licensing_look_up_licensing_event_history_in_setup_audit_trail.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_licensing_look_up_licensing_event_history_in_setup_audit_trail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 116cf7a976a2b96b1f18d8ae04308fa2c50c0bd5a82c57be82c1012001c9aa84
description: When a licensing event is triggered for your org, a corresponding entry is added to the Setup Audit Trail page. With Licensing Events enabled, standard entitlement delivery continues as usual, but an additional row is recorded for any license application—whether manual or occurring outside designated blockout periods.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Look Up Licensing Event History in Setup Audit Trail

When a licensing event is triggered for your org, a corresponding entry is added to the Setup Audit Trail page. With Licensing Events enabled, standard entitlement delivery continues as usual, but an additional row is recorded for any license application—whether manual or occurring outside designated blockout periods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions</td></tr></tbody></table>

For example, to view contracts, a user needs the Read permission on contracts. To assign a given permission to a user, that user’s license (or licenses) must support the permission. Multiple licenses can support a single permission.

1. In Setup, find and select **Setup Audit Trail**.
2. After a licensing request is delivered, an entry appears in the Setup Audit Trail table.
3. If a licensing request is applied manually (override) or outside the blockout period, a separate row logs the exact date and time of the event.
    
    ![Look Up Licensing Event History](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/look_up_licensing_event_history.png)