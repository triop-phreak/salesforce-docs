---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 721c15603de37a2cf7c98fbeda9c6d7c2f67ded41b8732363edfc23d22eee407
title: Create a Loyalty Program Using Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_create_program_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_create_program_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81d898fc7dd76c54cb6cf2138e8485e310e2c46b50642cfe4dc6183461a1aca7
description: The Loyalty Management app lets you create and set up loyalty programs for your Salesforce organization. You can configure each component of your loyalty program from the respective record page.
products:
  - Loyalty Management
release: "264"
---
# Create a Loyalty Program Using Record Pages

The Loyalty Management app lets you create and set up loyalty programs for your Salesforce organization. You can configure each component of your loyalty program from the respective record page.

You can start by creating a loyalty program and then add tiers, tier groups, program currencies, members, partners, voucher definitions, benefits, and promotions for your organization. A loyalty program tracks and manages members’ activities, measures tier points, and assesses members for tier upgrades. The program rewards and recognizes members with points or vouchers.

## Explore and Learn

Watch this video to understand how to create a loyalty program and add its tiers and currencies.

If you aren’t able to watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/play_btn.png) Design a Loyalty Program](https://salesforce.vidyard.com/watch/yHgRuc39KbzVEUNkvqnDor).

- **[Create a Loyalty Program](https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_program.htm&release=264.0.0&type=5)**  
    Create a B2B or a B2C loyalty program to enhance the business value for loyal customers and channel partners.
- **[Create a Benefit Type](https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_benefit_type.htm&release=264.0.0&type=5)**  
    Benefit Type groups benefits created under the benefit type.
- **[Add Benefits to the Benefit Type](https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_benefit.htm&release=264.0.0&type=5)**  
    Add benefits within the Benefit Type.
- **[Map Benefits to Actions](https://help.salesforce.com/s/articleView?id=xcloud.map_benefits_to_actions.htm&release=264.0.0&type=5)**  
    Associate benefits to Benefit Actions using **Map benefits to actions**. This action is optional.
- **[Benefit Actions](https://help.salesforce.com/s/articleView?id=xcloud.benefit_actions.htm&release=264.0.0&type=5)**  
    Benefit Actions are actions that can be triggered for a benefit. Benefit Actions are executed when a benefit is assigned to a member. For example, when a member is upgraded from Silver to Gold tier, the member gets priority support as an entitlement. This benefit requires a downstream action to create a priority service entitlement record in the Service Cloud. The record is created in the Service Cloud through benefit actions. The benefit action is executed to create the Priority Support Entitlement record when the Priority Support benefit is assigned to the member.
- **[Assign Member Tier Benefits](https://help.salesforce.com/s/articleView?id=xcloud.assign_member_tier_benefits_action.htm&release=264.0.0&type=5)**  
    The Assign Member Tier Benefits is a flow action used as part of tier assessment. The action creates, updates, or expires records in the Member Benefits table. The action is based on the tiers associated with member benefits that include a defined Benefit Action.
- **[Assign Dynamic Benefits to Members](https://help.salesforce.com/s/articleView?id=xcloud.benefits_dynamic_assign_member.htm&release=264.0.0&type=5)**  
    Use dynamic benefits to reward members based on the members' level of engagement with their loyalty program regardless of their current tier. For example, Early Access to Level X shoes is a benefit that is given to members who have completed a survey.
- **[Process Member Benefit Action](https://help.salesforce.com/s/articleView?id=xcloud.process_member_benefit_action.htm&release=264.0.0&type=5)**  
    The Process Member Benefit Action is a flow action used to execute the Benefit Action associated with a benefit in a Member Benefit record.