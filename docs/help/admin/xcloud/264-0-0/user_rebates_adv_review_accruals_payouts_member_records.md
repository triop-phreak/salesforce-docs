---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55806175b404e2ca8cc4272b265d971887f252f3f31fa85b82bd6c8fe074efb6
title: Review Accruals and Payouts on Member Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_review_accruals_payouts_member_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_review_accruals_payouts_member_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59e1ae0d7efffa868177cadc8971b90f0459bb94f3ec0eb4ae11a39549ad1913
description: When Advanced Rebates is enabled, Rebate Program Member record pages feature dedicated Payout and Accrual tabs to give program managers and finance teams clear visibility into calculated financial metrics.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Review Accruals and Payouts on Member Records

When Advanced Rebates is enabled, Rebate Program Member record pages feature dedicated Payout and Accrual tabs to give program managers and finance teams clear visibility into calculated financial metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

![The Details tab of the Blue Harbor Foodservice Group Rebate Program Member record page, showing the Payout and Accrual tabs alongside the Information and Summary sections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/review_accruals_payouts_member_record.png)

Switch between the Payout and Accrual tabs on the member record page to isolate settled disbursements from accrued liabilities.

Use the Payout tab to view:

- **Rebate Type Details:** Review summary payout metrics aggregated across each rebate type, including Payout Amount, Measure Type, Benefit Qualifier Value, and Measure Value.
- **By Payout Periods:** Expand specific fiscal payout periods to inspect period-level totals (Status, Start Date, End Date, Rebate Amount, Adjustment Amount, and Payout Calculation Date) alongside individual Rebate Type Payout records.

Use the Accrual tab to view:

- **Rebate Type Accrual Details:** Review summary accrual metrics aggregated across each rebate type, including Measure Type, Measure Value, Benefit Qualifier Value, and Accrual Amount.
- **By Payout Periods:** Track accrued financial liabilities categorized within specific payout period windows, featuring Delta Amount tracking (Payout - Accrual) alongside associated Rebate Type Payout records.
- **By Accrual Periods:** Expand specific monthly or weekly accrual periods to inspect period-level totals (Status, Start Date, End Date, Accrual Amount, Adjustment Amount, and Accrual Calculation Date) alongside detailed Program Rebate Type Accrual records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note The Payout and Accrual tabs are visible on member record pages when both Classic and Advanced Rebates are enabled in your org, or when Advanced Rebates is active on the selected program.