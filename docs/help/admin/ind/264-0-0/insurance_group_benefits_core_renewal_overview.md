---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99bd5de4a4c8a73c6d72aa0063f526396037a37f54961b09697bfd153cc53b13
title: Renew Member Policies for a New Contract Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_renewal_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renewal_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef1312d2f40f4d9e0061f901143de839b7d28ebe1c19bd6f638aefefaca095df
description: Renewal creates member policies for the next contract term based on the plans members select on the renewal census.
products:
  - Insurance
release: "264"
---
# Renew Member Policies for a New Contract Term

Renewal creates member policies for the next contract term based on the plans members select on the renewal census.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Renewal moves group coverage into a new contract term by creating member policies based on the plans selected on the renewal census. Existing policies from the previous term aren’t canceled or endorsed as part of the renewal.

## How Renewal Affects Member Policies

 
| Member plan selection | Renewal result |
| --- | --- |
| Selects a plan for the first time | A new policy is created with no previous-policy link. |
| Continues a plan from the previous term | A new policy is created and linked to the corresponding previous policy. |

When a member continues a plan from the previous term, the new policy links to the corresponding policy for that plan. New policies can also include coverage for dependents included in the renewal census.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example Emily, a Globex employee, continues her Medical Diamond plan and selects Dental Gold for the first time. A new Medical Diamond policy is created and linked to her previous Medical Diamond policy. A new Dental Gold policy is also created, but it has no link to the previous policy.

## Considerations for Group Insurance Contract Renewals

The renewal census is the source of truth for the members and plan selections processed during renewal. Only members included in the renewal census receive policies for the new term. If a member isn’t included in the renewal census, no policy is created for that member.

- **[Create a Renewal Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_renewal_quote.htm&release=264.0.0&type=5)**  
    Define and price the proposed group coverage for the upcoming contract term.
- **[Create the Renewed Contract](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_renewed_contract.htm&release=264.0.0&type=5)**  
    Establish the group’s coverage and eligibility for the upcoming contract term.
- **[Prepare a Renewal Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_renewal_census.htm&release=264.0.0&type=5)**  
    Define the members, plans, and dependent coverage for the upcoming contract term.
- **[Review Renewal Costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_renewal_costs.htm&release=264.0.0&type=5)**  
    Compare previous and updated costs before creating policies for the upcoming term.
- **[Renew Group Insurance Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renew_group_insurance_policies.htm&release=264.0.0&type=5)**  
    Create member policies in bulk for the plans selected on a renewal census.
- **[Verify Renewed Member Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_renewed_member_policies.htm&release=264.0.0&type=5)**  
    Confirm that the policies created for the renewed contract term match the renewal census.

#### See Also

- [Manage Member Changes During the Current Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_mta_overview.htm&release=264.0.0&type=5 "A member mid-term adjustment (MTA) updates one member's active coverage during the contract term without changing coverage for the rest of the group.")
- [Contract Mid-Term Adjustments for Group Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_mta_overview.htm&release=264.0.0&type=5 "Change group plans, coverages, eligibility, or covered membership during the current contract term.")
- [How Deep Clone Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_deep_clone_how_it_works.htm&release=264.0.0&type=5 "Deep Clone copies a group census hierarchy into a target census, and it can re-point member plan references between quote line items and contract group plans in the same operation.")