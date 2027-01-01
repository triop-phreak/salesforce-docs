---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d61bce23d1cca7b85eb70a139ac2c762498784efbfc4c9ecf7caa4786f1b5df0
title: Engagement Trail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_design_promotion_wizard_step_four_loyalty_engagement_trail.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_engagement_trail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0648c1197b5b0731831189a4fd72d5c86d3b2198cf8f19926a54f486c672bf26
description: Use the Engagement Trail promotion template to reward loyalty members for completing activity milestones. Use the default mode to give rewards when they complete a set of activities in any sequence. Use Single Activity Mode to reward members at up to three target levels of a single activity.
products:
  - Loyalty Management
release: "264"
---
# Engagement Trail

Use the Engagement Trail promotion template to reward loyalty members for completing activity milestones. Use the default mode to give rewards when they complete a set of activities in any sequence. Use Single Activity Mode to reward members at up to three target levels of a single activity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

## Default Mode

Use Engagement Trail to encourage diverse member behavior across multiple activity types. Create an engagement trail with up to five different activities that members complete in any sequence.

For example, set up an engagement trail promotion that includes multiple activities.

- Book cabs three times
- Book a flight that covers at least 1,000 miles
- Spend US$300 on hotel accommodations

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note When you update a milestone name or a cumulative measure to achieve a milestone, the loyalty promotion rule considers the milestone as a new engagement attribute.

## Single Activity Mode

Use Single Activity Mode of the Engagement Trail template to track members’ progress on a single activity and reward them on reaching multiple targets. Set up to three targets—easy, moderate, and hard—with progressively higher targets. Members can earn rewards as they meet milestone targets. If a member meets multiple targets with a single transaction, the member gets rewards for all the milestones.

For example, set up a promotion where members earn based on how much they spend.

- Easy: Get 500 bonus points when they spend $50
- Moderate: Get 1,500 additional bonus points when they spend $100
- Hard: Get 3,000 additional bonus points when they spend $200

Members who reach the hard target earn all three rewards and get a total of 5,000 total bonus points.

## Process Rules for Engagement Trail

How engagement attribute values are stored for each user depends on the [Track Member Progress for Engagement Trails Using Promotion Party Usage](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_track_engagement_trails_using_ppu.htm&type=5&language=en_US) setting.

When the setting is turned off, Loyalty Management uses the Update Current Value for Member Attribute process rule action to update loyalty program member attribute values (LoyaltyPgmMbrAttributeVal). To learn how the promotion works when you submit multiple Transaction Journals in a single API request or batch, see Update Current Value for Member Attribute in [Loyalty Program Process Rule Actions](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_actions.htm&language=en_US&type=5).

When the setting is turned on, the attributes for Engagement Trail promotions are stored in Promotion Party Usage records. To learn more, see [Track Member Progress in Engagement Trails](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_track_engagement_trails_using_ppu.htm&type=5&language=en_US).

- **[What Customers Do Section in the Engagement Trail Promotion Template](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_engagement_trail_member_do.htm&release=264.0.0&type=5)**  
    Create milestones by setting up cumulative measures and target values for eligible member events. Also, add custom conditions that are unique to your promotion’s requirements.
- **[What Members Get Section in the Engagement Trail Promotion Template](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_engagement_trail_member_get.htm&release=264.0.0&type=5)**  
    Select the rewards that loyalty program members earn when they complete all the milestone goals defined in the Engagement Trail promotion. Offer points, vouchers, and badges as promotion rewards to ‌members. Specify an expiration date for each reward.
- **[What Customers Do Section in Single Activity Mode of Engagement Trail Template](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_et_single_activity_member_do.htm&release=264.0.0&type=5)**  
    Select the activity to track and add custom eligibility conditions that apply to all targets.
- **[What Customers Get Section in Single Activity Mode of Engagement Trail Template](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_et_single_activity_member_get.htm&release=264.0.0&type=5)**  
    Define up to three targets—easy, moderate, and hard—that use progressively higher target values. Members earn rewards cumulatively as they reach each milestone.