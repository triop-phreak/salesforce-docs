---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5250dd7dbafdb05a29fdefa6bbb9e3f3efe9ed0e689a2bb018a855c7703044f
title: "Select Promotion Template: Loyalty Management Considerations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_gpm_select_promotion_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_select_promotion_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7381fc476a0ea9a7618e4e36acdd7359b5b4eb9fee88e82ad133d37249698e86
description: The Select Promotion Template step in the guided flow lists the templates that marketing managers and loyalty program managers use to create the promotion’s rules. When using Global Promotions Management templates on this step, you can also offer loyalty-specific rewards. In addition, you also have access to loyalty-specific templates.
products:
  - Loyalty Management
release: "264"
---
# Select Promotion Template: Loyalty Management Considerations

The Select Promotion Template step in the guided flow lists the templates that marketing managers and loyalty program managers use to create the promotion’s rules. When using Global Promotions Management templates on this step, you can also offer loyalty-specific rewards. In addition, you also have access to loyalty-specific templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Pricing Templates

When using pricing templates in Loyalty Management, you can offer loyalty rewards in addition to pricing rewards to all program members or specific tiers. Supported loyalty reward types are:

- Badges
    
    For example, all eligible loyalty program members get the top shopper badge.
- Points
    
    For example, all eligible loyalty members who are part of the Platinum tier get 500 non-qualifying points.
- Multiplier-based points
    
    For example, all eligible loyalty program members receive points equal to 10 times their transaction amount.

## Loyalty Promotion Templates

You also have access to these loyalty promotion templates.

- Accrual Events: Use the Accrual Events template to create rules that reward members of the company’s loyalty program when the members complete an eligible accrual event. Loyalty program managers can decide the accrual event that’s eligible for the promotion and add the event as a journal subtype of the journal type Accrual.
    
    The rule can offer the members rewards such as points, vouchers, badges, and games.
- Engagement Trail: Use the Engagement Trail template to create rules that reward the loyalty program members when they complete activity-driven milestones. Loyalty program managers can create different milestones with different activities and attract members to complete a few eligible activities to earn rewards. Engagement trail tracks long-term member behavior.

When you create a promotion using a loyalty promotion template, Loyalty Management automatically creates a loyalty process rule for the promotion upon activation.

- **[Rule Configuration with Loyalty Promotion Template](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty.htm&release=264.0.0&type=5)**  
    Create a promotion rule by using the configuration options available on loyalty promotion templates. Use the templates to reward only the members of the loyalty program. You can’t use loyalty promotion templates if the promotion isn’t associated with a loyalty program.