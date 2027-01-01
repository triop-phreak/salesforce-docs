---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1126ffacb04ab29f100ad85f876c951fe0d26f507ab1814bbb725b20f9f553a4
title: Proration Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_proration_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_proration_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e28bc4447fd7ec8c6f0eeb996cc7f2eed19d13105b0db9c09bd32d8121a7946c
description: A proration policy defines the rules used to calculate charges for partial billing periods and to handle rounding differences when amounts are distributed across multiple billing periods.
products:
  - Insurance
release: "264"
---
# Proration Policy

A proration policy defines the rules used to calculate charges for partial billing periods and to handle rounding differences when amounts are distributed across multiple billing periods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Remainder Strategy and Allow Proration Periods are the key settings that control this behaviour. Remainder Strategy determines how any leftover amount is handled when a policy premium or related charge can’t be evenly divided across billing periods. See [Proration Policy](https://help.salesforce.com/s/articleView?id=sales.subscription_management.htm&type=5&language=en_US) for more information.

Allow Partial Proration Periods controls how charges are calculated for partial billing periods. When this option is enabled, the system calculates charges based on the exact number of days in the partial period. When it’s disabled, the total amount is divided equally across all billing periods, regardless of the actual number of days in a partial period.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example : Consider a policy with an annual premium of $1,000 billed monthly. The prorated charge is $83.33 per month, leaving a remainder of $0.04. The remainder strategy specifies whether this remaining amount is applied to the first billing period or the last billing period.