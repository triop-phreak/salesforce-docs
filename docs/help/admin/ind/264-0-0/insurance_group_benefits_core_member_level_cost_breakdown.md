---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60679f43df921403e2338ffb0cf5f81a3c4a90102392f497e397f51017a27524
title: How Member-Level Cost Breakdown Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_member_level_cost_breakdown.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_level_cost_breakdown.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aeda0fe083b7a1a7f932aff263953191b000688483edb71f53e50e094da259b
description: Review how group insurance pricing is calculated and stored for individual members and dependents, including premium, tax, and fee amounts at the coverage level.
products:
  - Insurance
release: "264"
---
# How Member-Level Cost Breakdown Works

Review how group insurance pricing is calculated and stored for individual members and dependents, including premium, tax, and fee amounts at the coverage level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Member-level cost breakdown is a view of the premium, tax, and fee amounts associated with each member and dependent, instead of only group-level totals.

After the quote is rated, member-level cost breakdown provides visibility into the cost associated with each member and dependent. The breakdown includes the premium, tax, and fee amounts associated with each coverage and reflects the member's current plan and coverage configuration.

Member-level cost detail is available when the group census uses Member Stored rating. With Member Stored rating, pricing is calculated using individual member information and the resulting premium, tax, and fee amounts are stored for each member’s plan in the Group Census Member Plan and Group Census Member Plan Surcharge records.

## How Member-Level Costs Are Organized

The cost view follows the group's member hierarchy. Expand a primary member to see their dependents, and then expand the member's coverage details to review the premium, tax, and fee amounts associated with each coverage.

The view also shows the member's override status. This helps distinguish members who use the standard group class configuration from members whose plan or coverage configuration is customized.

## Example: Globex Inc.

In the Globex Inc. quote, Anita Sharma has a member-specific configuration for Dental Platinum. Her member-level cost view shows her Overridden Plans and Attributes status and the additional coverage included in her configuration.

After the additional coverage is selected and the product is re-rated, the Dental Platinum group price changes from $7,133 to $7,214. The member-level cost view reflects the updated member configuration and pricing.

- **[Review Member-Level Costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_member_level_costs.htm&release=264.0.0&type=5)**  
    See how costs break down by coverage for each member and dependent, and identify member-specific configurations that affect pricing.