---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a2e5b7f9d10240144f0aca7d389df046f34691559a6afc139ca4d9b29799bbd
title: Sales Transaction Line Editor and Transaction Summary Auto-Refresh Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_auto_refresh_stle_transaction_summary_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_auto_refresh_stle_transaction_summary_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db46fa9df5a2745aad151ba6fe3494da372e3df7833260081a658a1009838c31
description: Auto-refresh keeps data up to date across Sales Transaction Line Editor (STLE) and Transaction Summary as sales reps make changes. Auto-refresh isn't supported for Transaction Line Editor (TLE).
products:
  - Revenue Cloud
release: "264"
---
# Sales Transaction Line Editor and Transaction Summary Auto-Refresh Considerations

Auto-refresh keeps data up to date across Sales Transaction Line Editor (STLE) and Transaction Summary as sales reps make changes. Auto-refresh isn't supported for Transaction Line Editor (TLE).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

Review these considerations and limitations before configuring or enabling auto-refresh.

- Auto-refresh only applies to changes made by the currently active sales rep's actions. If another user changes the same quote or order while it’s open, the active sales rep's view doesn't auto-refresh. To include those changes, select Refresh from the dropdown menu.
    - System-triggered operations including Flows, Apex batches, and background jobs don’t auto-refresh.
- Turn on Change Data Capture for auto-refresh to work on both quotes and orders. Turning on only one object limits auto-refresh to that object type. Changes to quote line item, order item, quote line group, order line group, quote line detail, and order line detail refresh too.