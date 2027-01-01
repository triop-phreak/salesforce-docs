---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4144abed9315aa02dee8f1b1e6515c1bac63697fc10505e470d717e6308ee449
title: Calculation Engine and Data Output
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_calculation_engine_and_data_output.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_calculation_engine_and_data_output.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f0688b4a385e477c75f2f79517484b856421245d9a01bd4390dad8bfa8506a6
description: When a rebate type's Calculation Basis is set to Payout or Payout and Accrual, the advanced engine executes a coordinated sequence of six DPE definitions on Data Cloud. The engine automatically runs delta calculations to evaluate new or modified transactions since the last run, aggregating high-volume data without affecting core org performance.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Calculation Engine and Data Output

When a rebate type's Calculation Basis is set to Payout or Payout and Accrual, the advanced engine executes a coordinated sequence of six DPE definitions on Data Cloud. The engine automatically runs delta calculations to evaluate new or modified transactions since the last run, aggregating high-volume data without affecting core org performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

Executing the DPE sequence evaluates finalized transactions (up to the defined Transaction Grace Days) and generates records across three core Salesforce objects:

- Program Rebate Type Payout Source: Detailed line-item payout records per tier, member, product, and anchor.
- Program Rebate Type Payout: Summary payout total per rebate type.
- Rebate Program Member Payout: Final payable amount per member for the perio

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Because accrual and payout frequencies are independent, a weekly accrual period can cross a monthly payout period boundary. The engine automatically splits and attributes transactions to the correct period.

For detailed information on configuring and customizing each DPE definition, see [Data Processing Engine for Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dpe_example.htm&language=en_US&type=5).