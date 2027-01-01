---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51a5b3fbe2225498f28361dee05bb5415ec67741b9cbd5533c329c05053fd3f4
title: Advanced Rebate and Accrual Post-Processing - Status Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_dpe_status_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dpe_status_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df7f002c86bc79c779aa450b51fe4294028b02f1ad7aea67123fbb80bb80eb1e
description: The Status Update DPE sets the Status field on each Rebate Program Member Accrual from Calculation In Progress to Calculated after all amounts are confirmed. The records are now available for review and approval in the Rebate Program Member Accruals list view.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Advanced Rebate and Accrual Post-Processing - Status Update

The Status Update DPE sets the Status field on each Rebate Program Member Accrual from Calculation In Progress to Calculated after all amounts are confirmed. The records are now available for review and approval in the Rebate Program Member Accruals list view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

## Final Accruals

Members receive these accruals based on the benefit tiers they qualified for in April 2026.

- NovaTech and GlobalMed each receive $514.10 from the AMER Program. Because the AMER Program aggregates all products per member, the combined 170-unit total (Radius + Spectra) qualifies both members for Tier 2 rates on both rebate types.
- Rayler and SunriseRetail each receive $141.40 from the APAC Program for April 2026. The $141.40 reflects Radius only. Because the APAC Program aggregates per product, each product is calculated separately — Spectra transactions follow the same process and produce a separate accrual record.