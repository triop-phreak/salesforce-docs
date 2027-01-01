---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d800f8f8bd4a58e14156ef24508f61f55c1aaa196919c600a0bbaf17b7e2b2b7
title: Taxes and Fees for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_taxes_and_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_taxes_and_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bb62b88a75f8e5343984223187ccb7829ad3c0f66fb04dc8d4ecb9d4740f9e5
description: Apply taxes and fees to group benefit products as configurable surcharges that calculate, sequence, and persist through the full policy lifecycle, from quoting and rating through endorsement, cancellation, and renewal.
products:
  - Insurance
release: "264"
---
# Taxes and Fees for Group Benefits

Apply taxes and fees to group benefit products as configurable surcharges that calculate, sequence, and persist through the full policy lifecycle, from quoting and rating through endorsement, cancellation, and renewal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Taxes and fees for group benefits are configurable surcharges that you assign to group benefit products. Their amounts are calculated during rating and stored at each stage of the policy lifecycle.

For fundamentals on creating and assigning surcharges, see Set Up Insurance Surcharges.

The topics in this section cover what's specific to group benefits: how surcharges apply across the group hierarchy, how they're stored at each lifecycle stage, and how they behave during mid-term adjustments and renewals.

## Surcharge Types

Group benefits support two surcharge types, each stored in a different object at the quote stage and consolidated into Insurance Policy Surcharge (IPS) records at the policy stage.

| Type | What it represents | Quote-stage storage | Policy-stage storage |
| --- | --- | --- | --- |
| Tax | A statutory charge imposed by a government entity, such as a state or municipal tax. | Quote Item Tax Information (QITI) on the quote line item | Insurance Policy Surcharge (IPS) linked to the policy |
| Fee | An operational charge, such as a policy issuance fee or installment fee. | Quote Line Price Adjustment (QLPA) on the quote line item | Insurance Policy Surcharge (IPS) linked to the policy |

## Application Levels

Surcharges apply at three levels in the group product hierarchy. The level determines which record the surcharge amount is stored against during rating and which Insurance Policy record type it links to at the policy stage.

| Level | Where the surcharge applies | IPS links to |
| --- | --- | --- |
| Root Product | Across the policy as a whole. The surcharge amount is rolled up from underlying coverage amounts. | Insurance Policy |
| Group census member | Per member, based on the member's rolled-up premium across all plans. | Insurance Policy Participant |
| Coverage | Per coverage within a member's plan. | Insurance Policy Coverage |

Associated with Root Plan (root-level surcharges only): When on, the surcharge applies across all policy participants. When off, the surcharge applies only to the individual member's root plan record.

## Calculation Types

The calculation type determines how the surcharge amount is derived: as a fixed dollar amount, a percentage of the base premium, or a rules-based value defined in an Expression Set.

| Type | How it works | When to use |
| --- | --- | --- |
| Amount | A flat dollar value regardless of premium. | Fixed charges such as a $100 policy issuance fee. |
| Percentage | A rate applied to the base premium amount. | Rate-based charges such as a 10% state tax. |
| Expression Set | Rule-based logic defined in a pricing procedure using Salesforce Expression Sets. | Complex conditional surcharges, for example a $100 fee that applies only when the annual health premium exceeds $1,000. |

## Sequence and Calculation Order

When multiple surcharges apply to the same product, the Sequence field controls the order in which surcharges are processed. Lower sequence numbers are processed first.

Each surcharge is calculated independently against the original principal amount, not against the running total. For example, five surcharges each at 10% of a $1,000 premium each produce $100, for a total surcharge of $500. The sequence order does not cause one surcharge to become the base amount for the next.

## Lifecycle Flags

Two flags on the product surcharge record control how the surcharge behaves during mid-term adjustments and cancellations.

| Flag (API name) | What it controls |
| --- | --- |
| Proration Allowed (isProrationAllowed) | Whether the surcharge is prorated for mid-term endorsements that shorten the coverage period. When on, the system calculates the prorated delta. When off, the full amount applies regardless of the effective date. |
| Refund Allowed (isRefundAllowed) | Whether a refund is generated when a member policy is cancelled early. When on, the system calculates a prorated refund for the unused period. When off, no refund is generated. |

## Lifecycle Persistence

Surcharges are stored in different objects depending on the lifecycle stage.

| Stage | What happens | Where surcharges are stored |
| --- | --- | --- |
| Design Time | Admin creates and assigns surcharges to products. | ProductSurcharge records on the product. |
| Quoting and Rating | Rate All is invoked on the group census. | Summary level: QITI (taxes) and QLPA (fees) on the QLI. Member level: Group Census Member Plan Surcharge (GCMPS) records linked to GCMP or GCM records. |
| Pre-enrollment | Final rating before the census is finalized for enrollment. | GCMPS records updated. QITI and QLPA updated on the QLI. |
| Enrollment | Policies are created from the census. | GCMPS data migrated to Insurance Policy Surcharge (IPS) records linked to the Insurance Policy, Insurance Policy Participant, or Insurance Policy Coverage. |
| Endorsement | Mid-term member or contract change. | New IPS records created for the updated policy version. isProrationAllowed determines whether the delta is prorated. |
| Cancellation | Member policy terminated early. | isRefundAllowed determines whether a prorated refund (negative surcharge) is generated. |
| Renewal | Contract term ends; new contract is created. | IPS records regenerated against the new contract rates. Values are not carried from the prior term. They are recalculated. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Surcharge amounts at the member and coverage level are stored in Group Census Member Plan Surcharge (GCMPS) records during quoting and pre-enrollment, and migrated to IPS records at enrollment. See the Group Census Member Plan Surcharge object reference.

## View Member-Level Cost

The Member Stored census rating type calculates and stores premium, tax, and fee amounts at the individual member level during quoting. This is in addition to the Member Based and Summary Based rating types.

When Member Stored is configured, cost data is stored in the following objects:

- Group Census Member Plan: Stores the per-member, per-coverage premium totals.
- Group Census Member Plan Surcharge: Stores the detailed tax and fee breakdown for each coverage.

To view member-level cost from the quote, open the group class record and select **View Member Level Cost**. Expand the member tree to see the full cost breakdown for each primary member and their dependents, down to coverage level with premium, tax, and fee amounts.

- **[Configure Taxes and Fees for Group Benefit Products](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_taxes_and_fees.htm&release=264.0.0&type=5)**  
    Set the hierarchy level, calculation sequence, and lifecycle behavior for a surcharge on a group benefit product.
- **[Considerations and Limits for Group Benefits Taxes and Fees](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_taxes_and_fees_considerations.htm&release=264.0.0&type=5)**  
    Review the limits, sequencing rules, data persistence, and scope that apply to taxes and fees on group benefit products.