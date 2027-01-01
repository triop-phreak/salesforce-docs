---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aa8768f5efc19c870652462896bceb76c7cc80501399b4f409d3be1fb6ef17e
title: Accrual Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_design_promotion_wizard_step_four_loyalty_accrual.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_accrual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b426cb09438cc45b4d131d165ef3c53d485c2bb349afb0522d01f812b787b423
description: Use the Accrual Events promotion template to offer rewards to members of the company’s loyalty program when they complete an eligible activity. You can add granular conditions that decide the member transactions that are eligible for rewards. For example, if members shopping from the company’s app is an eligible activity, you can add granular conditions to reward members if they buy five items or more from the app.
products:
  - Loyalty Management
release: "264"
---
# Accrual Events

Use the Accrual Events promotion template to offer rewards to members of the company’s loyalty program when they complete an eligible activity. You can add granular conditions that decide the member transactions that are eligible for rewards. For example, if members shopping from the company’s app is an eligible activity, you can add granular conditions to reward members if they buy five items or more from the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

With the Accrual Events template, you can add only one rule to the promotion and the rule is eligible for only one customer activity. For example, to reward members with 100 points when they join the loyalty program and to offer customers 2X points when they shop from the shopping app, you must create two separate promotions.

You can use loyalty program process parameters to define additional eligibility conditions and configure point-based rewards in promotions created using the Accrual Events template. See [Create a Loyalty Program Process Parameter](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_parameter.htm&release=264.0.0&type=5 "Parameters store static values, dynamic values, and formulas. You can use parameters to define conditions or actions. Parameters can store multiple value types depending on the type and data type of the parameter.").

- **[What Members Do Section in the Accrual Events Promotion Template](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_member_do.htm&release=264.0.0&type=5)**  
    Select the granular details of the member transactions that are eligible for the promotion. You can also add custom conditions that are unique to your promotion’s requirements.
- **[What Members Get Section in the Accrual Events Promotion Template](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_member_get.htm&release=264.0.0&type=5)**  
    Select the rewards that the loyalty program members are eligible for as part of the promotion. You can offer points, vouchers, and badges as promotion rewards to the members. You can specify an expiration date and the limit for each reward.