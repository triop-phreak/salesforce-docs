---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 357c5b44a25e861bc9439c384a8fe261388f57a66b2abe8484d24e5eb001ad6a
title: What Customers Do Section in the Engagement Trail Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_design_promotion_wizard_step_four_loyalty_engagement_trail_member_do.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_engagement_trail_member_do.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f95cbcec33107fbb123307eef251818cfb52d9dee19a26d41396fba153a98a0
description: Create milestones by setting up cumulative measures and target values for eligible member events. Also, add custom conditions that are unique to your promotion’s requirements.
products:
  - Loyalty Management
release: "264"
---
# What Customers Do Section in the Engagement Trail Promotion Template

Create milestones by setting up cumulative measures and target values for eligible member events. Also, add custom conditions that are unique to your promotion’s requirements.

Here’s a sample business scenario that you can use to set up milestones in an engagement trail.

Smith-Jones Company decides to launch a Christmas promotion featuring three milestones. Members can earn rewards by completing all the milestones, regardless of the order in which they are achieved.

## Milestone 1: Book cabs at least three times

This milestone contains an accrual event that is measured based on quantity and the target value is three.

![First milestone with the event type set to Accrual, the cumulative measure as Quantity, and the target value as 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_engagement_trail_milestone01.png)

## Milestone 2: Book a flight covering at least 1000 miles

This milestone contains an accrual event that is measured based on distance and the target value is 1000 miles.

![Second milestone with the event type set to Accrual, the cumulative measure as Distance, and the target value as 1000](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_engagement_trail_milestone02.png)

## Milestone 3: Book a hotel room with a minimum spend of US$400

This milestone contains an accrual event that is measured based on amount and the target value is $400.

![Third milestone with the event type set to Accrual, the cumulative measure as Amount, and the target value as 400](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_engagement_trail_milestone03.png)

In the Advanced Settings section, set the number of times a member can earn rewards by completing all the milestone goals in the engagement trail. After you activate the promotion, you can’t change this value even if you deactivate the promotion later.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip To easily specify fields and values in your custom eligibility conditions, use the predefined loyalty aliases. See [Loyalty Program Process Aliases](https://help.salesforce.com/s/articleView?id=xcloud.predefined_loyalty_program_process_aliases.htm&type=5&language=en_US).