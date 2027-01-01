---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc8f0d92563efd499c0748ea7f6b452459d531bf4ce0e2b360453df558cfd913
title: Create and Manage Advanced Rebate and Accruals Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_create_manage_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_manage_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 629142489d366ac5dcf80d21025a1aad396bab2c360731e85b8259fdf8b6696c
description: Learn how to define independent frequencies, manage member accruals, and perform adjustments.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create and Manage Advanced Rebate and Accruals Programs

Learn how to define independent frequencies, manage member accruals, and perform adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

- **[Create an Advanced Rebate Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_program.htm&release=264.0.0&type=5)**  
    Create a rebate program to offer incentives to your partners when they meet agreed-upon targets. Specify the details of the program such as its duration, accrual period frequency, payout frequency, and program description.
- **[Create Rebate Types for a Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_rebate_types.htm&release=264.0.0&type=5)**  
    Define a type of incentive for members with an advanced rebate type. In Advanced mode, the engine uses Source Matching Fields to link high-volume transactions to members. Create rebate types from the Related tab of a rebate program record. Define rebate types to specify the incentive structure within a rebate program. A rebate program can include multiple rebate types, each representing a different strategy, such as volume, revenue, or growth. To configure a rebate type, create a Program Rebate Type record. Define the calculation logic, eligibility, benefit thresholds, and product associations to determine how rebates are calculated and paid out.
- **[Enroll Members to a Rebate Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_enroll_members.htm&release=264.0.0&type=5)**  
    Add partners, dealers, and distributors as members to a rebate program. Add Account records to a program to enroll members. Add one account at a time, or use an existing Accounts list view to enroll multiple members. You can enroll an account in multiple rebate programs. View the enrolled members on the Members related list of a rebate program record.
- **[Create Accrual Periods for a Rebate Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_accrual_periods.htm&release=264.0.0&type=5)**  
    Create accrual periods to establish the specific timeframes for tracking financial liabilities within your program.
- **[Create Payout Periods for a Rebate Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_payout_periods.htm&release=264.0.0&type=5)**  
    Create payout periods to establish the specific timeframes for settling payouts within your program. Payout periods are based on the (payout) Frequency of the program and can differ from accrual periods.
- **[Define Product Eligibility for Rebate Types](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_define_product_eligibility.htm&release=264.0.0&type=5)**  
    To define when an advanced rebate applies to a product or a list of products, configure a filter on the program rebate type. The calculation engine uses this filter in Data Cloud to include or exclude specific transactions from the accrual and payout calculations.
- **[Add Benefits and Benefit Mappings for a Rebate Type](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_add_benefits_mappings.htm&release=264.0.0&type=5)**  
    Create benefits for an advanced rebate type to define thresholds and how payouts are scaled. You can introduce granularity by adding benefit-mapping criteria, which the engine uses as Anchors during high-volume processing in Data Cloud.