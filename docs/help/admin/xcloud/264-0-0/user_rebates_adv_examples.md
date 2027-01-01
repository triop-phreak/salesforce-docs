---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3414ee624f45777601476ae1df97a385126a201848b43d7fa73f853bbb66b069
title: Examples - Rebate and Accrual Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1fbecdee31f7c188fa08c252f69eb864723ed91f0d3cfb1518a5bfce31502d9
description: Explore these real-world implementation scenarios to see how the Data Processing Engine (DPE) calculates financial liabilities, processes high-volume transaction data in Data Cloud, and applies program rules across various business models.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Examples - Rebate and Accrual Calculation

Explore these real-world implementation scenarios to see how the Data Processing Engine (DPE) calculates financial liabilities, processes high-volume transaction data in Data Cloud, and applies program rules across various business models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Advanced Rebate and Accruals Management enabled.</td></tr></tbody></table>

- **[Calculate Accrual Amounts Across Multiple Accrual Periods (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_calc_accruals_multiple_periods_example.htm&release=264.0.0&type=5)**  
    This example shows how accruals are calculated for a member across multiple accrual periods. Accruals help finance teams project future liabilities and reserve funds before final settlement.
- **[Run a Rebate Program for AMER and LATAM Partners (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_run_program_example.htm&release=264.0.0&type=5)**  
    This example shows how an administrator in an automotive company configures an end-to-end advanced rebate program to calculate monthly accruals for channel partners using Data Processing Engine definitions on Data Cloud.
- **[Calculate Payouts for Year-Over-Year Growth (Example)](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_calculate_payouts_yoy_growth_example.htm&release=264.0.0&type=5)**  
    This example shows how payouts are calculated for a growth-based rebate type by comparing a member's current period revenue against baseline revenue from the same period in the prior year.
- **[Calculate Flat Rebates Per Transaction (Example)](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_calculate_flat_rebates_per_transaction_example.htm&release=264.0.0&type=5)**  
    This example shows how flat, per-transaction rebates are calculated independently for each transaction record as it is ingested into Data Cloud without period volume aggregation.
- **[Compare Stepped and Retrospective Calculation Methods (Example)](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_compare_stepped_retrospective_example.htm&release=264.0.0&type=5)**  
    This example contrasts how the same transaction volume produces different financial output and source records depending on whether the rebate type uses the Stepped or Retrospective calculation method.