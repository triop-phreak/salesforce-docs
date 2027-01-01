---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f48841dad0e25e23725224b3eec70be54d7e53d045cfe5d699181dbc66a7640
title: Understand Proration and Refunds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_understand_proration_and_refunds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_understand_proration_and_refunds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 137d1c1f60d23b1bce5d0c2a411fc7733aea209bdfcdb54cf2ed3cc6a2258d88
description: Proration and refund settings control how surcharge amounts are adjusted and reversed across policy lifecycle events.
products:
  - Insurance
release: "264"
---
# Understand Proration and Refunds

Proration and refund settings control how surcharge amounts are adjusted and reversed across policy lifecycle events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

## Proration Allowed

The Proration Allowed checkbox controls whether the surcharge amount is prorated based on the number of days the policy is effective.

If Proration Allowed is enabled, the system prorates the surcharge amount during issuance, endorsement, renewal, or cancellation based on day count. Billing supports these prorated changes.

If Proration Allowed is disabled, the system applies the full term amount during midterm changes. This is treated as a price-based change, and billing doesn’t currently support price-based endorsements. As a result, billing may fail for those transactions.

Proration ensures that charges and refunds reflect the actual number of days each policy version is in effect.

For example, a policy is issued for a 12-month term with a surcharge of ₹1,200, and Proration Allowed is enabled on the surcharge.

When the policy is issued:

- The system calculates the surcharge based on the policy effective period.
- The amount is prorated based on the number of days in the policy term and included in billing.

Midway through the term, the policy is endorsed with an effective date after 3 months.

Because Proration Allowed is enabled:

- The system recalculates the surcharge amounts for the affected policy versions using day-based proration.
- Charges apply only for the number of days each policy version is effective.
- Billing reflects the prorated amounts instead of applying the full term surcharge again.

## Refund Allowed

The Refund Allowed checkbox controls whether a refund is generated when a policy is canceled before the end of the term.

- If enabled, the system generates a refund for the prorated amount.
- If disabled, no refund is generated even if the surcharge is partially chargeable.

For example, a policy is issued with the following details

- Term: January 1, 2026 – December 31, 2026
- Surcharge Amount: ₹1,200
- Refund Allowed: Enabled

The policy is canceled effective April 1, 2026.

Because Refund Allowed is enabled:

- The system determines the number of unused days between April 1, 2026 and December 31, 2026.
- The surcharge amount is prorated based on the cancellation date using day-based proration.
- A refund is generated for the unused portion of the surcharge.

If Refund Allowed is disabled:

- The policy is still canceled.
- No refund is generated.
- The full ₹1,200 surcharge remains charged, even though the policy ended early.