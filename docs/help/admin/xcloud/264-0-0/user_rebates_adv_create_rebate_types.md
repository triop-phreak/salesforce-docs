---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 071a87dcbd1588677df4e59288b0dde17fd4656764296c7e7af21fcdd324507f
title: Create Rebate Types for a Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_create_rebate_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_rebate_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41f193a6400aad355fb37e2fac41bb2f9529146beb56d6f97745f0f0620f2816
description: Define a type of incentive for members with an advanced rebate type. In Advanced mode, the engine uses Source Matching Fields to link high-volume transactions to members. Create rebate types from the Related tab of a rebate program record. Define rebate types to specify the incentive structure within a rebate program. A rebate program can include multiple rebate types, each representing a different strategy, such as volume, revenue, or growth. To configure a rebate type, create a Program Rebate Type record. Define the calculation logic, eligibility, benefit thresholds, and product associations to determine how rebates are calculated and paid out.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Rebate Types for a Program

Define a type of incentive for members with an advanced rebate type. In Advanced mode, the engine uses Source Matching Fields to link high-volume transactions to members. Create rebate types from the Related tab of a rebate program record. Define rebate types to specify the incentive structure within a rebate program. A rebate program can include multiple rebate types, each representing a different strategy, such as volume, revenue, or growth. To configure a rebate type, create a Program Rebate Type record. Define the calculation logic, eligibility, benefit thresholds, and product associations to determine how rebates are calculated and paid out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

- **[Create Rebate Types Using Program Rebate Type Records](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_rebate_types_records.htm&release=264.0.0&type=5)**  
    Create and configure rebate types directly from a rebate program record to define incentive structures, eligibility criteria, and accrual calculation logic.
- **[Create Rebate Types with APIs](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_rebate_types_apis.htm&release=264.0.0&type=5)**  
    You can create program rebate types for migration and integration purposes by using APIs that are available with Rebate and Accrual Management Advanced. However, to define the eligibility criteria for rebate types that are created by using APIs, ensure that you complete these additional steps.