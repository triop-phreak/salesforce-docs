---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7cf3e8168eaefb14702c2ff281e08e3720a13b94a9f92229618066210a4b44d
title: Restore a Member to the Default Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_bespoke_revert_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_revert_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03cdea3eca71bb2704fb6a2abe056ca46b09538b936fb96d41b6a3de51f3f97c
description: When a member no longer needs a customized configuration, restore the member's plan and coverage selections to the group class default before continuing with quote rating.
products:
  - Insurance
release: "264"
---
# Restore a Member to the Default Configuration

When a member no longer needs a customized configuration, restore the member's plan and coverage selections to the group class default before continuing with quote rating.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The member has an existing override.

1. Open the applicable group insurance quote.
2. Open Group Quoting LWC.
3. Find the root product and expand the applicable group class.
4. From the Group Census Classification Summary row's action menu, select **Override Member Plan Configuration**.
5. On the Override Enabled tab, find the member whose configuration you want to restore.
6. Open the member's action menu and select **Revert to Default Configuration**.
7. Confirm the change.
8. Rate the affected quote product.

The member's overridden plan and coverage configuration is replaced with the default configuration for their group class.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

If Priya no longer needs Rajesh's copied Extended Care deductible, revert Priya to her default configuration. Her plan and coverage selections return to the standard configuration for her group class, and the quote can then be rated with the updated configuration.

The quote is now ready for the pricing, tax, fee, and rating steps. See [Choose How to Calculate Member Premiums](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_choose_member_premium_calculation.htm&release=264.0.0&type=5 "Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated."). For contracts that use automated plan assignment during enrollment and other lifecycle operations, see [Automated Member Plan Assignment for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5 "Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.").