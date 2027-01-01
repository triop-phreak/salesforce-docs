---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 446fe39b155ee6b7e37adf0fbf60115171df769e5bece2c8af8df9699e04a494
title: Generate Billing Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_generate_billing_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_generate_billing_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ecd23931ec77ee1eb476302fc9ce85ab061a5f39db7352363b2e2685f2c841a
description: This task describes how billing schedules and billing schedule groups are generated for a policy using milestone (hybrid) billing during policy issuance.
products:
  - Insurance
release: "264"
---
# Generate Billing Schedules

This task describes how billing schedules and billing schedule groups are generated for a policy using milestone (hybrid) billing during policy issuance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

1. Issue the insurance policy.
    
    When the policy is issued, policy lifecycle services automatically perform proration and premium calculations, create insurance policy transactions, and transaction details for premiums, fees, tax, and commissions.
2. From the Insurance Policy Transactions related list, select **Send to Billing**.
    
    This action:
    
    - Triggers the billing service
    - Creates billing schedule groups
    - Creates billing schedules and billing schedule groups for each premium, fee, and commission item
    
    Billing schedules are created based on the Billing Treatment (including milestone configuration) associated with the policy or coverage.

- **[Example: Milestone-Based Billing Schedule Generation](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_example_milestone_billing_schedule_generation.htm&release=264.0.0&type=5)**  
    This example illustrates how milestone-based billing schedules are generated during policy issuance using inherited and overridden billing treatments.