---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fba795f077a80f61b3cb216eda00074e4c4ee1c0e47c39bfd2d32a761dffc066
title: Review Enrollment Costs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_review_enrollment_costs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_enrollment_costs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15ab2558868a632cddeaafd83905ddd87c27ed80198c6baddf6994ea383c1184
description: Check the premium, tax, and fee amounts by product, plan, and coverage for the members in the rated enrollment census before you create policies.
products:
  - Insurance
release: "264"
---
# Review Enrollment Costs

Check the premium, tax, and fee amounts by product, plan, and coverage for the members in the rated enrollment census before you create policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

- The enrollment census is rated.
- Updated member pricing is available.

The cost review provides two perspectives:

- **Summary-Based:** Displays the aggregated cost impact for the entire enrollment census. Use this perspective to review the overall cost across members and products.
- **Member-Based:** Displays the cost impact for an individual member and their applicable plans and coverages. Access this perspective through the **Review Cost Impact** row action on the primary member.

During enrollment, the Previous Cost is $0 for all members because they don’t yet have an existing policy. Previous Cost applies only during mid-term adjustments, when members already have active coverage.

1. Open the enrollment census.
2. Select **Review Cost Impact** to review the cost impact for the entire census.
3. Review the overall cost impact, including the applicable cost changes across the census.
4. To review the cost impact for an individual member, select **Review Cost Impact** from the primary member’s row action.
5. Select a product category.
6. Review the applicable plans.
7. Expand a plan to view its coverages.
8. Review the **Premium**, **Taxes**, and **Fees**.
9. Verify that the cost reflects the member's final configuration.

The cost review provides a detailed breakdown by product category, plan, coverage, premium, tax, and fee.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., Anita's Implants coverage adds $81 to her cost after the enrollment census is rated.

#### See Also

- [How Member-Level Cost Breakdown Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_level_cost_breakdown.htm&release=264.0.0&type=5 "Review how group insurance pricing is calculated and stored for individual members and dependents, including premium, tax, and fee amounts at the coverage level.")
- [Rate Enrollment Members](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_enrollment_members.htm&release=264.0.0&type=5 "Calculate pricing for the members in the enrollment census after the final plan configuration is set, so that policy creation uses current premium, tax, and fee amounts.")