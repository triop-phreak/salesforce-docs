---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a30b7ea7209ffb8151e8bc040d05971f691587051113da8559212353e50b6f7
title: Manage Member Changes During the Current Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_member_mta_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_mta_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ba38a1f58fd1e16056ba53522b961e5a7eb129f04720cac6e3c5edc24e7e2f
description: A member mid-term adjustment (MTA) updates one member's active coverage during the contract term without changing coverage for the rest of the group.
products:
  - Insurance
release: "264"
---
# Manage Member Changes During the Current Term

A member mid-term adjustment (MTA) updates one member's active coverage during the contract term without changing coverage for the rest of the group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

A member mid-term adjustment (MTA) applies a change to an individual member or family after enrollment. Use it for events such as marriage, new hire, termination, dependent changes, or plan and coverage changes.

A marriage can add a dependent, a new hire can join the group, or an employee can leave the organization before the contract term ends. A member MTA applies the required change to the affected member or family while preserving the existing coverage for the rest of the group.

The adjustment starts from the member's current policy configuration. This provides the baseline for the proposed change, so the adjustment reflects the member's existing plans and coverage before the event is applied.

The event type, event effective date, and event action describe what is changing and when it takes effect. The effective date determines the portion of the contract term affected by the change, and the resulting cost (premium, taxes, and fees) is adjusted accordingly.

You can review the resulting cost before the policy change is applied. The cost impact shows the previous and updated amounts for the affected member or family, including premium, tax, and fee detail.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example In the Globex Inc. scenario, Anita Sharma gets married and adds her spouse during the contract term, while Michael Peterson leaves the organization. Anita’s policy is updated from the effective date of her endorsement, while Michael’s coverage ends on his termination date.

- **[Describe a Member Mid-Term Change](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_describe_member_mta_change.htm&release=264.0.0&type=5)**  
    A Member MTA census describes the changes required to update active member policies during the current contract term.
- **[Understand Valid and Invalid Combinations in a Member MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_valid_invalid_mta_combinations.htm&release=264.0.0&type=5)**  
    Make sure the event type, event action, and plan values in a Member MTA census are consistent so that the adjustment processes without errors.
- **[Generate a Member MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_generate_member_mta_census.htm&release=264.0.0&type=5)**  
    Create a census from the current policies of selected primary members and their dependents to serve as the baseline for a mid-term change.
- **[Prepare the Member MTA CSV](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_member_mta_csv.htm&release=264.0.0&type=5)**  
    Add event details, member information, and the resulting plan and coverage configuration to the generated Member MTA CSV.
- **[Upload the Member MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_upload_member_mta_census.htm&release=264.0.0&type=5)**  
    Load the edited Member MTA CSV into the generated census so the requested changes become part of the adjustment data.
- **[Rate Members for the MTA](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_members_for_mta.htm&release=264.0.0&type=5)**  
    Calculate the resulting premium, tax, and fee amounts for the members on an MTA census.
- **[Review Cost Impact Before Adjusting Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_member_mta_cost_impact.htm&release=264.0.0&type=5)**  
    Compare previous and updated premium, tax, and fee amounts to confirm that pricing matches the requested member changes.
- **[Apply Changes to Active Member Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apply_member_mta_changes.htm&release=264.0.0&type=5)**  
    Update the policies of the members on a rated MTA census with the reviewed changes.

#### See Also

- [Contract Mid-Term Adjustments for Group Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_mta_overview.htm&release=264.0.0&type=5 "Change group plans, coverages, eligibility, or covered membership during the current contract term.")
- [Renew Member Policies for a New Contract Term](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renewal_overview.htm&release=264.0.0&type=5 "Renewal creates member policies for the next contract term based on the plans members select on the renewal census.")