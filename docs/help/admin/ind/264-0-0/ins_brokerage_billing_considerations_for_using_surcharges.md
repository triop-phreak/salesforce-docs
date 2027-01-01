---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85fc94fff8fe0901679047eb1e93820ca12c017b12d81a8cf4625326c169008a
title: Considerations for Using Surcharges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_considerations_for_using_surcharges.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_considerations_for_using_surcharges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2e63ba93a71d7056bd6620223cacb7fc2add4a3ace4c571c03c6567bf2ec3d7
description: Learn how to set up and manage surcharges correctly to avoid billing issues and ensure accurate calculations.
products:
  - Insurance
release: "264"
---
# Considerations for Using Surcharges

Learn how to set up and manage surcharges correctly to avoid billing issues and ensure accurate calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Here are some things to keep in mind while working with surcharges.

A surcharge must be associated with:

- An Insurance Policy, and
- Only one of the following entities:
    - Insurance Policy
    - Asset Insurance Policy Participant
    - Insurance Policy Coverage

Don’t associate the same surcharge with multiple entities at the same time. A surcharge can be linked to the policy and only one additional entity (asset, participant, or coverage).

If a surcharge is associated in unsupported ways, the system may allow the configuration, but billing doesn’t consider those amounts, which can lead to unexpected billing results.

Surcharges aren’t automatically deleted when you delete a coverage, asset, or participant. If you remove a coverage or asset without first deleting its associated surcharges, those surcharges remain linked to the policy, creating an invalid hierarchy and causing endorsement transaction generation to fail. So, the best practice is to always delete surcharges first, then delete the coverage, asset, or participant before endorsement.

## Parent Surcharge

The Parent Surcharge field is used to create a hierarchy between two surcharge records. Use the Parent Surcharge field when you want to apply a tax on top of a fee. In this setup, the fee acts as the parent surcharge, and the tax is added as a child surcharge on that fee. This relationship ensures that the system calculates billing correctly by applying the tax to the fee amount instead of treating both as independent charges.

The parent–child surcharge relationship must follow these rules:

- The parent surcharge must be of type Fee.
- The child surcharge must be of type Tax.
- A Tax surcharge can reference a Fee surcharge as its parent.
- A Fee surcharge must not reference another surcharge as its parent.

If you select a parent surcharge, the system enforces these rules to ensure valid billing calculations. If you don’t specify a parent surcharge, the surcharge is treated as a standalone charge.