---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8084d5a34fffe3e26674d81715c79365c2eb211fa7fc772ab60cd06040227b3a
title: Choose How to Calculate Member Premiums
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_choose_member_premium_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_choose_member_premium_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6992e02563cf415bd2efbd0a2c44d4eb66790d48820ec7a76a56489077312f44
description: Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated.
products:
  - Insurance
release: "264"
---
# Choose How to Calculate Member Premiums

Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

The Census Rating Type determines whether pricing is calculated at the group or member level and whether member-level cost (premium, taxes, and fees) is stored.

| Rating Type | Pricing behavior | Pricing detail |
| --- | --- | --- |
| Summary Based | Calculates cost (premium, taxes, and fees) from census-level totals. | Group-level pricing |
| Member Based | Calculates the cost (premium, taxes, and fees) separately for each member, for every coverage, rolled up to the plan. | Member-level calculation |
| Member Stored | Calculates the cost (premium, taxes, and fees) for each member and stores the member's premium, tax, and fee amounts. | Member-level pricing with stored amounts |

Member Stored uses individual member attributes during rating and stores the resulting member-level cost (premium, taxes, and fees) in the Group Census Member Plan and Group Census Member Plan Surcharge records. The stored detail supports member-level cost review and capabilities that require individual member pricing.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

In the Globex example, Anita's member-specific Dental Platinum configuration includes Extended Care and an overridden Out Patient deductible. Member Stored rating lets the pricing process store the resulting member-level premium, tax, and fee detail for that configuration.