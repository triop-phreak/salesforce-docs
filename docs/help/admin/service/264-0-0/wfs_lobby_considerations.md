---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77105358a14df6856c64a1cae6617c869f537dc7f3c7c0d916f2ba41d4120e23
title: Considerations for Using Lobby Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_lobby_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_lobby_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51b9d35be919660be7b2e1df1f7179dd47356d3c1e978abee1795f1571cb0b2e
description: Keep these things in mind when you use lobby management.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Considerations for Using Lobby Management

Keep these things in mind when you use lobby management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- To access lobby management, you need the Workforce Scheduling Lobby Greeter permission set.
- Lobby management doesn’t support Experience Cloud and Experience Cloud users for both walk-in appointments and scheduled appointments.
- If a service appointment doesn’t appear in the Scheduled Service Appointments list, make sure that its parent record (for example: Account or Work Order) exists in the org and is shared with the user. Lobby management excludes a service appointment when it can’t resolve the appointment’s relationship to the parent record due to data sampling in sandboxes or record-level security restrictions.