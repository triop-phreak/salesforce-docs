---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2c7e9b64ac0a768c17247aabcf1f508372004df9c187f0454725e1e35e8f46c
title: Decision Table-Based Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_decision_table_based_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_decision_table_based_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0577fae9a3f5b604b72a692259ab526051b49b1e073300791392190d40d23451
description: When customers fulfill conditions specified in the decision table, they get the corresponding rewards.
products:
  - Marketing
release: "264"
---
# Decision Table-Based Promotion

When customers fulfill conditions specified in the decision table, they get the corresponding rewards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

If customers fulfill any of the conditions in the decision table, they get:

- 10% cart discount
- 10% discount on unit price of product or category products

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_tip.png)

Tip The Decision Table-Based Promotion template is well suited for industries whose promotion eligibility criteria don't map to the retail-specific pricing promotion templates, or for promotions that have many similar rules that differ only by a small set of values. For example, an insurance company can offer a different discount percentage for each combination of product, premium term, and signed and submission date range. Instead of creating a rule for each combination, define the combinations as rows in a decision table and let the template generate the rules for you.

## Prerequisites for Using the Decision Table-Based Promotion Template

Marketing managers typically work with admins to ensure that these prerequisites are completed before they configure a promotion rule with the Decision Table-Based Promotion template. See [Create a Decision Table for the Decision Table-Based Promotion Template](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_decision_table_for_promotions.htm&release=264.0.0&type=5 "Marketing managers use the Decision Table-Based Promotion template to configure a promotion rule from the conditions and rewards that a decision table defines. Before marketing managers can use the template, create a reference decision table that uses the Global Promotions Management usage type.")

## How the Decision Table-Based Promotion Template Works

Unlike other pricing promotion templates, the Decision Table-Based Promotion template doesn't have a separate What Customers Do section—you select the decision table, map its output to a reward, and add the rule rows that decide when a customer's cart qualifies for the reward, all from the What Customers Get section.

Select the decision table that you want to use, and then select the numeric output column of that decision table that supplies the discount value for each rule.

- **[What Customers Get Section in the Decision Table-Based Promotion Template](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_decision_table_based_promotion_customers_get.htm&release=264.0.0&type=5)**  
    Offer customers a discount on their cart or on the unit price of a product with the Decision Table-Based Promotion template. The discount value for each promotion rule comes from the output column of the decision table that you select.