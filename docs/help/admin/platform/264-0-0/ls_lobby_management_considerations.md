---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f87f379a031787a6b3d2aea1192d1a61a45d1a8d55a7f659fef74fd1b6872568
title: Considerations for Using Lobby Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_lobby_management_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd84796cca5f99e8cd4c9a7c38cb705dc43f4e3bba6363fe213fc2d552be804a
description: Keep these things in mind when you use lobby management.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Using Lobby Management

Keep these things in mind when you use lobby management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- To access lobby management, you must have the Salesforce Scheduler Greeter permission set license (PSL). The Greeter PSL is included at no extra cost, and your org receives 50 Greeter PSLs for each Salesforce Scheduler license. See [Licenses for Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_licenses_for_salesforce_scheduler.htm&release=264.0.0&type=5 "Users who book customer appointments, users who take customer appointments, and assets require different licenses.").
- Lobby management doesn’t support Experience Cloud and Experience Cloud users for both drop-in appointments and scheduled appointments.
- If a service appointment doesn’t appear in the Scheduled Service Appointments list, make sure that its parent record (for example: Account or Work Order) exists in the org and is shared with the user. Lobby management excludes a service appointment when it can’t resolve the appointment’s relationship to the parent record due to data sampling in sandboxes or record-level security restrictions.