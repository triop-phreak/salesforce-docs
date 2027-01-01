---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 947c866641176713d9922340594773bb27c6cb84ba21cba219019f517d2d8251
title: Accruals and Payouts Calculation in Rebate and Accrual Management Advanced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_accrual_and_payout_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_accrual_and_payout_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 700923f1291d4f57c79428466e54e67dd6fff49e90f74ad816f8cc4b1202ea13
description: Learn how the Advanced Rebate Engine uses Program Rebate Type configurations to process high-volume transaction data in Data Cloud. By setting independent accrual and payout bases, you can track estimated financial liabilities on a different cadence than finalized cash disbursements.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Accruals and Payouts Calculation in Rebate and Accrual Management Advanced

Learn how the Advanced Rebate Engine uses Program Rebate Type configurations to process high-volume transaction data in Data Cloud. By setting independent accrual and payout bases, you can track estimated financial liabilities on a different cadence than finalized cash disbursements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

- **[How Are Accruals Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_how_accruals_calculated.htm&release=264.0.0&type=5)**  
    Define the calculation basis of a rebate type and add an Accrual Frequency to specify how often to track financial liabilities. In the Advanced engine, you can decouple accruals from payouts to recognize accounting liabilities more frequently than cash disbursements.
- **[How Are Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_how_payouts_calculated.htm&release=264.0.0&type=5)**  
    Define the calculation basis of a rebate type and add a payout Frequency to specify how often payouts are settled. In the Advanced engine, payouts run on Data Cloud and you can decouple payouts from accruals so that cash disbursements settle on a different cadence than the accounting liabilities you recognize.
- **[Set Up Data Processing Engine (DPE) for Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_setup_dpe.htm&release=264.0.0&type=5)**  
    Learn how a coordinated sequence of Data Processing Engine (DPE) definitions on Data Cloud calculates accruals and payouts. Clone and activate the standard definitions, execute them in exact sequential order, extend your aggregation model using custom anchors, and build automated flows to run the entire pipeline seamlessly.
- **[Manage Advanced Rebate Payout Calculations](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_manage_payout_calculations.htm&release=264.0.0&type=5)**  
    Payouts are the actual amounts paid to members based on finalized transactions and tier attainment for a payout period. To compute payouts, run a sequence of six Data Processing Engine (DPE) definitions on Data Cloud using a payout calculation basis. The engine aggregates finalized transactions, determines each member's tier attainment, and syncs output back to Salesforce Core across three payout objects.