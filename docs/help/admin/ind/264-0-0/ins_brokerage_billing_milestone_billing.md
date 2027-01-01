---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f74318404a343e8684cbaadca43549ca7244ac0b9317616488e4100559d4293
title: Milestone Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_milestone_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_milestone_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90188a86b3ff203e7cc8a4fa1d0ba8c869b6edea824dcba20f33cb2ed3a14748
description: Milestone Billing, also referred to as Hybrid Billing, allows insurers to split premium and fee amounts across multiple invoices based on predefined milestone percentages and offset dates. This approach supports down payments and staggered collections across the policy lifecycle.
products:
  - Insurance
release: "264"
---
# Milestone Billing

Milestone Billing, also referred to as Hybrid Billing, allows insurers to split premium and fee amounts across multiple invoices based on predefined milestone percentages and offset dates. This approach supports down payments and staggered collections across the policy lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Milestone Billing is driven by Billing Treatments, which define how amounts are distributed over time, and is executed through policy lifecycle events using the standalone billing API.

- **[Configure Milestone Billing for a Policy](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_configure_milestone_billing_for_a_policy.htm&release=264.0.0&type=5)**  
    Assign a milestone billing treatment to a policy in the draft state to define how payments are distributed before the policy is finalized and sent for billing.
- **[Generate Billing Schedules](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_generate_billing_schedules.htm&release=264.0.0&type=5)**  
    This task describes how billing schedules and billing schedule groups are generated for a policy using milestone (hybrid) billing during policy issuance.
- **[Handle Price Change Endorsements for Milestone Billing](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_handle_price_change_endorsements_for_milestone_billing.htm&release=264.0.0&type=5)**  
    Process mid-term price adjustments for insurance policies using milestone billing to automatically calculate the delta (difference) between the updated and previous versions of the policy and adjust future invoices to ensure financial accuracy.