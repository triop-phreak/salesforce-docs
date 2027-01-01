---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6404ba9bded0e22e8ad797d4ac271c15b2e9327cf8a6a79c508823b7764d3382
title: Manage Accruals and Payouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_manage_accruals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_manage_accruals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bde7663202794820ff5cad7530f1761ae0eeeea405c74a90ba7dacb1271341a
description: With Rebate and Accrual Management Advanced, you can calculate accruals and payouts for rebate types independently. Program managers can view the accrual and payout information for each member and each accrual period.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Manage Accruals and Payouts

With Rebate and Accrual Management Advanced, you can calculate accruals and payouts for rebate types independently. Program managers can view the accrual and payout information for each member and each accrual period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Advanced Rebate and Accruals Management enabled.</td></tr></tbody></table>

Accrual is the financial liability recorded by the company based on transaction projections or flat rates, whereas Payout is the actual amount that you pay based on the finalized recorded transactions and tier attainment. In the Advanced engine, both are calculated by the same six DPE definitions on Data Cloud; the Calculation Basis on each rebate type determines whether the engine produces accrual results, payout results, or both. Decoupling accrual frequency from payout frequency lets you recognize accounting liabilities more frequently than cash disbursements.

To accurately plan for the upcoming financial period, your finance team must estimate monetary dues against a rebate program. Calculate accruals upfront or on a more frequent schedule (e.g., weekly) to verify the potential payment due at the end of a month or quarter.

Calculate accruals by using actual transaction data processed through Data Processing Engine (DPE) definitions on Data Cloud. The engine applies benefit tier values to calculate accrued amounts based on transaction volumes.

If partners aren't attaining a benefit threshold during a period, you can still accrue based on a predefined measure type and value. By doing so, you'll be better prepared with your finances if partners reach a higher threshold later in the year, ensuring the funds are already reserved.

- **[Activate a Rebate Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_activate_program.htm&release=264.0.0&type=5)**  
    Activate an advanced rebate program to start the calculation of accruals and payouts for the enrolled members. To activate a rebate program, ensure the associated rebate types, members, and benefit tiers are in Active status.
- **[Clone a Rebate Program and Rebate Type](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_clone_program.htm&release=264.0.0&type=5)**  
    Use the Clone and Clone with Related actions on Rebate Program and Program Rebate Type records to copy a record along with its related records. For Advanced Rebate programs, this allows you to quickly replicate independent accrual and payout configurations for new regions or periods.
- **[Examples - Rebate and Accrual Calculation](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_examples.htm&release=264.0.0&type=5)**  
    Explore these real-world implementation scenarios to see how the Data Processing Engine (DPE) calculates financial liabilities, processes high-volume transaction data in Data Cloud, and applies program rules across various business models.
- **[Review Accruals and Payouts on Member Records](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_review_accruals_payouts_member_records.htm&release=264.0.0&type=5)**  
    When Advanced Rebates is enabled, Rebate Program Member record pages feature dedicated Payout and Accrual tabs to give program managers and finance teams clear visibility into calculated financial metrics.