---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ba37834257841773f975f12ff3ef8c5f29b495e52c5bdda679acbbf4412ed3f
title: Contract Mid-Term Adjustments for Group Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_contract_mta_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_mta_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f7ca05b9d1979677ccc329927c3bedd7f5d440f27381ee88a517b5e79d5368f
description: Change group plans, coverages, eligibility, or covered membership during the current contract term.
products:
  - Insurance
release: "264"
---
# Contract Mid-Term Adjustments for Group Insurance

Change group plans, coverages, eligibility, or covered membership during the current contract term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

A contract endorsement changes the group contract rather than a single member’s policy. Examples include adding or removing a plan, changing plan or coverage details, changing group class eligibility, or changing the group membership covered by the contract.

The endorsed contract version and Contract Mid-Term Adjustment (MTA) census define the resulting member policy changes. Only members included in the Contract MTA census are affected. A member omitted from the census retains the existing policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note All members that require a policy adjustment must be part of this census. If a member is missing from the census, the member’s policies aren’t changed.

## How Contract Changes Affect Member Policies

The member plan selections in the Contract MTA census determine how the affected member policies change.

 
| Member plan selection | Policy result |
| --- | --- |
| Selects a plan added to the endorsed contract | A new policy is created for the selected plan. |
| Continues a plan from the earlier contract | A new endorsed policy version is created and linked to the earlier policy based on the contract version. The original policy is shortened in line with the shortened contract version. |
| Doesn’t select a plan from the earlier contract | The existing policy is canceled. |

A canceled policy uses the endorsed contract’s start date as the cancellation effective date and includes a cancellation transaction with the applicable refund amount.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example Globex currently provides Dental Basic. The company endorses the contract to add Medical Basic. Sarah continues Dental Basic and also selects Medical Basic. James selects Medical Basic but doesn’t continue Dental Basic. When the adjustment is processed, a new Medical Basic policy is created for both members, Sarah receives a new endorsed version of Dental Basic linked to her earlier policy, and James’s existing Dental Basic policy is canceled. An endorsed policy version links to the earlier policy version.

- **[Create an Endorsement Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_endorsement_quote.htm&release=264.0.0&type=5)**  
    Capture the proposed contract changes and review their pricing before the endorsed contract version is created.
- **[Prepare a Contract MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_contract_mta_census.htm&release=264.0.0&type=5)**  
    Define the members and plan selections that the endorsed contract applies to.
- **[Review Contract Cost Impact](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_contract_cost_impact.htm&release=264.0.0&type=5)**  
    Compare previous and updated costs, with details by product, plan, coverage, member, premium, tax, and fee, before applying a contract endorsement.
- **[Apply Contract Changes to Member Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apply_contract_changes.htm&release=264.0.0&type=5)**  
    Update the affected member policies in one bulk operation from the endorsed contract configuration.
- **[Verify Contract Endorsement Results](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_contract_endorsement_results.htm&release=264.0.0&type=5)**  
    Confirm that the new, endorsed, and canceled policies match the member plan selections in the Contract MTA census.

#### See Also

- [Manage Member Changes During the Current Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_mta_overview.htm&release=264.0.0&type=5 "A member mid-term adjustment (MTA) updates one member's active coverage during the contract term without changing coverage for the rest of the group.")
- [Renew Member Policies for a New Contract Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renewal_overview.htm&release=264.0.0&type=5 "Renewal creates member policies for the next contract term based on the plans members select on the renewal census.")
- [How Deep Clone Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_deep_clone_how_it_works.htm&release=264.0.0&type=5 "Deep Clone copies a group census hierarchy into a target census, and it can re-point member plan references between quote line items and contract group plans in the same operation.")