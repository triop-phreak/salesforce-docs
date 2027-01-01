---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84f06a4f6ced8aab6d8d3ddd77b410c8c4eaa9c8e2c8ae6d0687f580c92ce1db
title: Review Cost Impact Before Adjusting Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_review_member_mta_cost_impact.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_member_mta_cost_impact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 365797e9dcda6ed6300141758b0ea91095e34da7dd0c1811a8c15da0261c4c78
description: Compare previous and updated premium, tax, and fee amounts to confirm that pricing matches the requested member changes.
products:
  - Insurance
release: "264"
---
# Review Cost Impact Before Adjusting Policies

Compare previous and updated premium, tax, and fee amounts to confirm that pricing matches the requested member changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The MTA census is rated successfully.
- The proposed member and plan changes are complete.

After the MTA is rated, review the cost impact before you apply the changes to active policies.

The cost review provides two perspectives:

- **Summary-Based:** Displays the aggregated cost impact for the entire MTA census. Use this perspective to review the overall cost impact across affected members and products.
- **Member-Based:** Displays the cost impact for an individual member, including previous and new costs for applicable products, plans, and coverages. Access this perspective through the **Review Cost Impact** row action on the primary member.

The member-level comparison also lets you inspect changes to root product and individual coverage attributes. When a member switches between root products in the same category, the previous and new product configurations appear one below the other to make comparison easier.

1. Open the MTA census.
2. Select **Review Cost Impact** to review the cost impact for the entire census.
3. Review the overall cost impact across the affected members and products.
4. To review the cost impact for an individual member, select **Review Cost Impact** from the primary member’s row action.
5. Review the Previous Cost and New Cost for each affected product.
6. Select a product category and review the applicable plans.
7. Expand a plan to view its coverages.
8. To compare changes in more detail, use the row action for a root product or individual coverage to compare its previous and updated attributes.
9. If the member switches to another root product in the same category, review the previous and new product details displayed one below the other.
10. Toggle **Show Cost Breakdown** to review the Premium, Tax, and Fee distribution within the overall cost.
11. Review the applicable Premium, Tax, and Fee amounts.
12. Repeat the cost impact review for each affected member before applying the changes.

The cost impact shows how the proposed adjustment changes the cost for affected products, plans, and coverages. For a member who adds a dependent, the change can include the dependent’s prorated coverage cost. For a terminated member, the change can include the prorated refund for canceled coverage. Only the policy version affected by the adjustment shows a cost change; unaffected portions of the term retain their original cost.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For Anita Sharma’s family, the previous cost is $462 and the new cost is $852, reflecting the additional prorated cost associated with Suraj Sharma. For Michael Peterson, the previous cost is $1,500 and the new cost is $369, reflecting the prorated cost of the policies being canceled.

#### See Also

- [How Member-Level Cost Breakdown Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_level_cost_breakdown.htm&release=264.0.0&type=5 "Review how group insurance pricing is calculated and stored for individual members and dependents, including premium, tax, and fee amounts at the coverage level.")
- [Apply Changes to Active Member Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apply_member_mta_changes.htm&release=264.0.0&type=5 "Update the policies of the members on a rated MTA census with the reviewed changes.")