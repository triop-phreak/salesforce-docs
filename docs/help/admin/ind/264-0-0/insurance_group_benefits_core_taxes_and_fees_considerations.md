---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aafa4b333256c6fea0651d8b8a33dd966b9f35c8cd0370705cbbfba589b8f06
title: Considerations and Limits for Group Benefits Taxes and Fees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_taxes_and_fees_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_taxes_and_fees_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87b77c10d8e967704ba316792cb6eaf9176de176ed4a9ee6facf3cf1e1e78077
description: Review the limits, sequencing rules, data persistence, and scope that apply to taxes and fees on group benefit products.
products:
  - Insurance
release: "264"
---
# Considerations and Limits for Group Benefits Taxes and Fees

Review the limits, sequencing rules, data persistence, and scope that apply to taxes and fees on group benefit products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

These considerations and limits apply when you configure and rate taxes and fees on group benefit products.

| Constraint | Limit |
| --- | --- |
| Fees per quote line item (QLI) | 5 |
| Taxes per quote line item (QLI) | 5 |

## Sequencing Rules

- Sequence numbers must be unique per product for surcharges at the same hierarchy level.
- Surcharges at the same hierarchy level execute in ascending sequence order.
- If two surcharges share the same sequence number at the same level, the execution order is not guaranteed.

## Data Persistence by Object

| Object | Stage | What it stores |
| --- | --- | --- |
| ProductSurcharge | Design Time | Surcharge definition, type, calculation method, sequence, and lifecycle flags, linked to the product. |
| GCMPS (Group Census Member Plan Surcharge) | Quoting, rating, and pre-enrollment | Per-member, per-coverage surcharge amounts. Child records of Group Census Member Plan. Uses a polymorphic lookup to GCMP (root plan or coverage level) or GCM (member level). |
| QITI (Quote Item Tax Information) | Quoting, rating, and pre-enrollment | Summary-level tax rollup on the quote line item. |
| QLPA (Quote Line Price Adjustment) | Quoting, rating, and pre-enrollment | Summary-level fee rollup on the quote line item. |
| IPS (Insurance Policy Surcharge) | Post-enrollment, endorsement, and renewal | Surcharges linked to the Insurance Policy, Insurance Policy Participant, or Insurance Policy Coverage. Migrated from GCMPS at enrollment; recalculated at endorsement and renewal. |

## Scope

- Pre-aggregation of term tax and fee amounts at the QLI level isn’t supported. Aggregated term amounts for taxes and fees are not stored on QLI records.
- Class-level surcharges are not evaluated during group rating. Assign surcharges to products, not group classes.
- Changes to product surcharge configuration after enrollment do not automatically update IPS records on active policies.