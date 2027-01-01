---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f22fea5aa83e7f7ea46ff69e5f28f59d7de629f341af3445768e04d47c5d7618
title: Review Member-Level Costs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_review_member_level_costs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_member_level_costs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0b3f4a9db4941f23d5016f376484b26efa83e94f87d6cb41cb300d4726350d7
description: See how costs break down by coverage for each member and dependent, and identify member-specific configurations that affect pricing.
products:
  - Insurance
release: "264"
---
# Review Member-Level Costs

See how costs break down by coverage for each member and dependent, and identify member-specific configurations that affect pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The group census uses Member Stored rating.
- The quote is rated.

After rating the quote, review the retained member-level costs to confirm that the pricing reflects the member's final configuration.

1. Open the group insurance quote.
2. Open Group Quoting LWC.
3. Find the root product and expand the applicable group class.
4. From the Group Census Classification Summary row's action menu, select **View Member-Level Cost**.
5. Expand a primary member to view their dependents and coverage details.
6. Review the Premium, Taxes, and Fees for the member and their dependents.
7. Review the member's override status and configuration.

The View Member-Level Cost page provides the member and dependent cost breakdown for the selected group class.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., review Anita Sharma's Dental Platinum cost after rating. Her member-level view shows the additional Extended Care coverage, the overridden configuration, and the associated premium, tax, and fee amounts. This gives the benefits administrator the member-level pricing needed before confirming the quote.