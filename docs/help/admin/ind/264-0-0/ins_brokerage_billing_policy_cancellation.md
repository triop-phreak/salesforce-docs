---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa43735ea7b10224de759de4542448e4bb7be4e8be1db82adc9cd5bb0f12541d
title: Policy Cancellation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_policy_cancellation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_policy_cancellation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a637bcb470b7311c947527d576fcde2ed8bf9b2f4e6a49d021c10e8d42dded8c
description: Cancel an issued policy to end coverage before the policy expiration date and generate financial transactions for billing.
products:
  - Insurance
release: "264"
---
# Policy Cancellation

Cancel an issued policy to end coverage before the policy expiration date and generate financial transactions for billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Before cancelling a policy, ensure that:

- The insurance policy is in the Issued stage.
- Insurance Policy Transaction and Insurance Policy Transaction Detail generation are enabled in Setup.
- Billing configuration, including billing timing, proration behavior, and refund eligibility, is defined at the org or policy level.
- A Bill To Account and Bill To Contact are available based on your billing configuration.
- Proration Allowed is enabled on coverages and surcharges where proration is required.
- Refund Allowed is enabled on coverages and surcharges where credits or refunds are expected.

After you cancel a policy:

- Coverage ends on the cancellation effective date, and the policy stage changes to Cancelled.
- Earned and unearned portions of the policy term are calculated based on the cancellation effective date. Proration applies to premiums, fees, and taxes according to the policy configuration.
- Billing timing and refund settings determine whether credits or billing adjustments apply.
- An Insurance Policy Transaction with category Cancellation is created.
- Insurance Policy Transaction Detail records capture prorated premium, fee, and tax amounts across coverages and surcharges.
- Existing billing schedules are adjusted to prevent invoicing beyond the cancellation date.

- **[Example: Policy Cancellation](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_example_policy_cancellation.htm&release=264.0.0&type=5)**  
    This example shows how policy cancellation affects policy structure, transactions, and billing for a simple health policy.