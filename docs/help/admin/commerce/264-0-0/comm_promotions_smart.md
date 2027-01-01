---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d55e7e9dd73d85b6ad8d9329af4ec48dffe764ed7a010652ee82acd1174709b
title: Create a Promotion Using the Guided Workflow with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_smart.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_smart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 822676a52adcf5afb47e86889ac90292c3c0b0afa199fa510ea88cec3ff65a68
description: Draft a promotion for your B2B store with just a few clicks by using Einstein and Commerce data. Quickly create basic and advanced promotions using natural language instructions and generative AI.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Promotion Using the Guided Workflow with Einstein

Draft a promotion for your B2B store with just a few clicks by using Einstein and Commerce data. Quickly create basic and advanced promotions using natural language instructions and generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27467e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27467e61 ">To create promotions with Einstein:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27467e61 ">Smart Commerce Promotions and Recommendations</td>

          </tr>
        </tbody>
      </table>

To use generative AI, first turn on Einstein Generative AI. The EinsteinGPTCommerceAddOn license is also required to create Commerce promotions with Einstein. Contact your Salesforce Admin for help.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Promotions**, and then click **Draft with Einstein**.
3. Populate the Einstein instruction box.
    - To create a promotion with pre-selected data, select a promotion template.
    - To add products and categories, click **Search for products or categories**. Select the products or categories to include, and click **Insert**.
    - Enter text to describe the promotion.
4. Click **Draft Promotion**.
5. On the New Promotion page, customize the fields as needed.
    1. Select the audience for your promotion.
        
        If you select **Specific Buyer Groups**, search for the buyer groups that you want to add. If you don’t select a buyer group, the promotion applies to all the customers in the store.
    2. For Name, enter the internal name for your promotion.
        
        To localize the display name, see [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&type=5&language=en_US).
    3. To activate the promotion as soon as you save it, select **Active**. The promotion isn’t available in your store until you activate it.
        
        Alternatively, you can save the promotion and activate it later. To improve performance, activate and prioritize only the promotions that you’re using. You can assign up to 50 manual and 50 automatic promotions to a store and its buyer groups.
    4. (Optional) Select whether to exclude qualifying items from a discount.
        
        For example, if you have a “Buy two shirts, get 50% off pants” promotion, the two shirts that qualify for the promotion aren’t discounted
    5. (Optional) Select whether to make the promotion tiered.
        
        If you choose to make promotions tiered, you can only add discounts and qualifiers within the promotion tier record page. See [Add a Promotion Tier for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_add_tier.htm&release=264.0.0&type=5 "Use tiers to create progressive discounts that encourage larger orders. Add a display name to show buyers the tier they reached and how much more they need to order to unlock the next discount. You can create up to 10 tiers per promotion.") .
    6. For Display Name, enter a name for customers to see in the cart.
        
        If you don’t enter a display name, customers don’t know what discount they’re receiving.
    7. (Optional) Select whether to apply an approacing discount to the promotion. Select this optin to send an alert to customers if their cart is approaching a discount. Set a threshold value on the promotion qualifier for whne the message is show to customers.
        
        Apply approaching discount alerts to promotions that target shipping, shipping rates, or transactions. Only the total transaction can act as a qualifier for promotions with approaching discount alerts.
    8. (Optional) Enter the terms and conditions.
        
        To localize the terms and conditions, see [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&type=5&language=en_US).
    9. Add discounts.
        
        For the target type, select the type of item that you want to apply the discount to. For the target, choose the specific item. Then select the adjustment type. For multicurrency stores, choose the Currency ISO Code. Enter the numeric value corresponding to the adjustment type that you selected. See  [Define a Discount for a B2B Store from Within the Guided Workflow](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_discount_workflow.htm&release=264.0.0&type=5 "Set a target type and an adjustment type, and specify the amount to discount.")
    10. (Optional) Add qualifiers.
        
        For the qualifier type, select the type of item you want to set specific requirements to. Then, choose the quantifier type. Set a value for the qualifier. See  [Choose What Qualifies for a Promotion for a B2B Store from Within the Guided Workflow](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_qualifiers.htm&release=264.0.0&type=5 "Use a qualifier to set specific requirements for a discount to be added to a promotion. For example, you can require customers to spend a minimum amount to qualify for a percentage discount on a particular product. ").
    11. (Optional) Add coupons.
        
        Enter the coupon code and the associated promotion. Set the status to **Active**. Enter the redemption limit for all buyers and the redemption limit per buyer. Enter the start and end dates. See  [Create a Coupon for a B2B Store from Within the Guided Workflow](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_coupon_workflow.htm&release=264.0.0&type=5 "Create coupons that customers can redeem. The coupon has the same discount and qualifier rules as the promotion that it’s associated with.") .
    12. Enter a priority number.
        
        The priority number determines which promotions apply first. The lower the number, the higher the priority. If you don’t enter a priority number, or if two applied promotions have the same priority, prioritization tiebreaker rules apply. See [Prioritizing Promotions](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_prioritization.htm&release=264.0.0&type=5 "When a cart is eligible for multiple promotions, your exclusivity and priority rules determine which promotions apply. Priority is first determined by exclusivity, which specifies whether a promotion can be combined with other promotions. Next, the promotion’s priority is based on its priority number, discount type, discount amount, and promotion ID.").
    13. Select an exclusivity to specify whether a promotion can be combined with other promotions. See [Prioritizing Promotions](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_prioritization.htm&release=264.0.0&type=5 "When a cart is eligible for multiple promotions, your exclusivity and priority rules determine which promotions apply. Priority is first determined by exclusivity, which specifies whether a promotion can be combined with other promotions. Next, the promotion’s priority is based on its priority number, discount type, discount amount, and promotion ID.").
    14. To limit the number of times a customer can use the promotion in one cart, enter a value for Maximum Applications Per Cart.
    15. Select a discount order. For example, most expensive or least expensive.
    16. To make sure that discounted items are cheaper than qualifying items, select a discount restriction.
    17. (Optional) Enter the promotion’s start and end dates.
    18. Save your changes.
6. Verify that the promotion details are correct on the Segments, Tiers, Coupons, Discounts, and Qualifiers.
7. If you haven’t already activated the promotion, when you’re ready, on the Details tab, click **Active**.
    
    When you activate the promotion, it becomes available in your store.

#### See Also

- [Einstein Prompts for Creating Promotions](https://help.salesforce.com/s/articleView?id=commerce.comm_prompts_for_promotions_smart.htm&release=264.0.0&type=5 "When creating promotions with Einstein, use natural language text to describe the promotion.")
- [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Einstein Generative AI & Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
- [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)