---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c66a8868038207ff40a6f46bcd385b49df2c33ea893752d8e8ef08eebb1d365
title: Reinstate an Insurance Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_reinstate_insurance_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_reinstate_insurance_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 432cb25041fa6b00c52a460f2d81aa308cae376551440a2ab872763de1c1c2fd
description: Restore a canceled policy to active status and generate financial transactions for billing.
products:
  - Insurance
release: "264"
---
# Reinstate an Insurance Policy

Restore a canceled policy to active status and generate financial transactions for billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Ensure that:

- The insurance policy is in the Cancelled stage
- Insurance Policy Transaction and Transaction Detail generation are enabled
- Billing configuration is defined, including Bill To Account and Contact.

1. Open the original (mother) policy that contains the canceled version.
2. Click **Reinstate**.
3. Enter a reinstatement date.
4. Save your changes.

- A new policy version is created using the last canceled version
- The policy, including all associated components, resumes from the reinstatement date to the original policy end date
- Premiums, fees, and taxes are prorated for the reinstated period
- A reinstatement transaction and corresponding transaction details are generated