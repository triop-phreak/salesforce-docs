---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9c1f8da96a80538873a1864ad0f1ea8dde4d9c9fc0e55b763867e5d813befce
title: How Automated Plan Assignment Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_auto_plan_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a2e0265a1b998b5bd86168d3c08e09b52b2798cce2ebf1d41c9dc1cf71e35f0
description: Automated plan assignment reads contract group plans, applies group class eligibility, and creates Group Census Member plans without requiring plan data in the census upload.
products:
  - Insurance
release: "264"
---
# How Automated Plan Assignment Works

Automated plan assignment reads contract group plans, applies group class eligibility, and creates Group Census Member plans without requiring plan data in the census upload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Automated plan assignment resolves each member's plans during census upload, using the plan data in the CSV when it's provided and the contract group plans when it isn't.

## Plan Resolution Order

For each product category, the system follows this priority:

- If the census CSV includes a plan selection for a member in a category, the system uses that value.
- If no plan is provided for a category, the system retrieves the eligible plan from the contract group plans based on the member's group class.

## One Plan per Category Requirement

For automated assignment to succeed in a category, exactly one contract group plan must be eligible for the member in that category. If multiple eligible plans exist, the system returns an error for that member in the error CSV. To resolve this, either provide the plan explicitly in the CSV or update the contract so only one plan per category is eligible.

## Override Types

| Override Type | Behavior |
| --- | --- |
| Default (or blank) | System assigns plans from the contract. Standard attributes apply. |
| Override Attributes | Member receives standard contract plans. Attribute values can be customized individually. |
| Override Plans and Attributes | System uses the plan and attribute values provided in the CSV, including plans not listed as contract group plans. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note A blank value in an individual member's Override Type cell is treated the same as Default. This ensures backward compatibility for CSVs that don't include override configuration for every row.

## Auto-Created Contract Group Plans

When a member's CSV row specifies a plan that does not have an existing contract group plan (CGP) and the member's Override Type is Override Plans and Attributes, the system creates a CGP automatically. Otherwise, the plan is flagged in the error CSV.

## Dependent Behavior

- Dependents inherit the root plan from the primary member.
- Dependents can have different coverage selections than the primary member.
- If a dependent's plan is not a subset of the primary member's root plan, the system returns an error for that dependent's plan.
- Attribute updates via CSV upload aren't supported for primary members or dependents. To update attribute values, use the individual census management APIs.