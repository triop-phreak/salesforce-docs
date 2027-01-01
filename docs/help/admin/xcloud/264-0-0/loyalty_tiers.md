---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a90f54b9f8c6c4421267b48b133e97f42ebc0bb483b8fc2a1a7bcefedf8dfc84
title: Loyalty Tiers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tiers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tiers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd9bf86b37a08ae1c7302516102af8854e84bc5f2e21ff1efbca4a8009e71ccb
description: Use loyalty tiers to give your most engaged members more exclusive benefits. Tiers categorize members based on qualifying points, which members earn through their loyalty program activities.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Tiers

Use loyalty tiers to give your most engaged members more exclusive benefits. Tiers categorize members based on qualifying points, which members earn through their loyalty program activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

Tiers work together with tier groups and tier assessment. A tier group contains tiers and sets the rules that apply to them. Tier assessment then uses those rules and your members’ qualifying points to decide which tier each member belongs to.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note History tracking isn’t enabled for tiers by default. To turn it on, see [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US).

## How Tier Groups Relate to Tiers

A tier group contains one or more tiers. Each tier’s sequence number sets its position in the group’s hierarchy. The group also defines the settings that apply to every tier in it. See [Loyalty Tier Groups](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tier_groups.htm&release=264.0.0&type=5 "A tier group holds the tiers that members move through as they earn qualifying points. It also sets the tier model, qualifying period, tier period, and expiration rules for those tiers.").

## How Tier Assessment Works

Tier assessment is how members move between tiers. When an assessment runs, it compares each member’s current qualifying point balance with the minimum points that each tier requires. A member moves up as soon as they qualify, to the highest tier whose requirement they meet, even if that skips tiers. A member moves down, or is reassessed in the same tier, only after the member’s tier expiration date passes. You can define and run tier assessment rules. See [Tier Assessment](https://help.salesforce.com/s/articleView?id=xcloud.tier_assessment.htm&release=264.0.0&type=5 "Review the tier assignment of members at regular intervals and at the end of the tier period to check whether members are eligible for a tier upgrade based on their current qualifying points balance. You can either use a loyalty program process or a flow to upgrade the tier of the eligible members.").

![Recognize Frequent Shoppers with Tiers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Recognize Frequent Shoppers with Tiers

Northwind Outfitters, an outdoor gear retailer, wants to reward the most active members of its Trail Rewards loyalty program. To do this, its loyalty program manager creates a tier group named Trail Status with four tiers.

Trail Status Tier Group    
| Tier | Sequence Number | Qualifying Points Needed | Benefits |
| --- | --- | --- | --- |
| Base | 1 | 0 | None |
| Silver | 2 | 1,000 | Free standard shipping |
| Gold | 3 | 5,000 | Silver benefits and early access to sales |
| Platinum | 4 | 10,000 | Gold benefits and a dedicated support line |

The program manager also sets up loyalty program processes and promotions that reward members with qualifying points when they purchase products and write product reviews.

When a member named Toby joins Trail Rewards, he starts in the Base tier. After a few purchases and reviews, he has 1,200 qualifying points. When the next tier assessment runs, his qualifying points meet the Silver threshold of 1,000, so he moves up to Silver and gets free standard shipping.

- **[Loyalty Tier Groups](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tier_groups.htm&release=264.0.0&type=5)**  
    A tier group holds the tiers that members move through as they earn qualifying points. It also sets the tier model, qualifying period, tier period, and expiration rules for those tiers.
- **[Create a Loyalty Tier Group](https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_tier_group.htm&release=264.0.0&type=5)**  
    Create a loyalty tier group for the hierarchical grouping of the tiers in your loyalty program.
- **[Create a Loyalty Tier](https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_tier.htm&release=264.0.0&type=5)**  
    Create a loyalty tier to categorize members based on their qualifying points.
- **[Add Benefits to a Tier](https://help.salesforce.com/s/articleView?id=xcloud.add_benefits_to_a_tier.htm&release=264.0.0&type=5)**  
    Add benefits to a loyalty tier so members in the tier receive those benefits.
- **[Select Members for Tier Assessment Automatically](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_member_tier_assessment_selection.htm&release=264.0.0&type=5)**  
    Turn on automatic tier assessment selection to flag members whose qualifying point balance has changed, so your tier change process evaluates only the members who need reassessment.
- **[Tier Assessment](https://help.salesforce.com/s/articleView?id=xcloud.tier_assessment.htm&release=264.0.0&type=5)**  
    Review the tier assignment of members at regular intervals and at the end of the tier period to check whether members are eligible for a tier upgrade based on their current qualifying points balance. You can either use a loyalty program process or a flow to upgrade the tier of the eligible members.