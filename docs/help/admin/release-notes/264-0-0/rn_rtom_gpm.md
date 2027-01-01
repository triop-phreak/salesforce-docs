---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62246161747738182c016779d4528ee956b26cc26c3c17581765f32c588d9b7a
title: Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_rtom_gpm.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rtom_gpm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db13ae130c3e93533c7a0a09ab0b2a727bcd7f92e1f05562d72e483e6e62258b
description: Tailor every promotion to how each customer actually shops, instead of applying the same discount to everyone. Get granular control on how multiple promotions combine on a single order, so shoppers get compelling deals without unintended discount stacking. Build promotions around your own business logic instead of fitting into a standard template.
products:
  - Cross Cloud
release: "264"
---
# Global Promotions Management

Tailor every promotion to how each customer actually shops, instead of applying the same discount to everyone. Get granular control on how multiple promotions combine on a single order, so shoppers get compelling deals without unintended discount stacking. Build promotions around your own business logic instead of fitting into a standard template.

- **[Create Promotions That Adapt to Each Customer's Purchase Behavior](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_personalized_promotions.htm&release=264.0.0&type=5)**  
    Increase your promotional ROI with highly personalized, targeted promotions. Set customer-specific spending thresholds based on purchasing patterns to increase overall, category, or product-specific spending. Offer tailored discounts that appropriately challenge customers without being too difficult to reach.
- **[Control How Promotions Stack by Using Custom Evaluation Groups](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_promotion_group_subgroup.htm&release=264.0.0&type=5)**  
    Create more flexible discount strategies while controlling how promotions combine on the same cart. Organize promotions into custom subgroups and assign First Promotion, Highest Discount, or Stacked Evaluation to each subgroup, helping prevent unintended discounts while supporting more compelling offers. Previously, promotions in the same category, such as all line-level promotions, had to share one evaluation method. Now, you can create subgroups within that category so some promotions are applied based on the best discount while others stack.
- **[Create Industry-Specific Promotions with Decision Tables and Custom Eligibility Rules](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_decision_table_template.htm&release=264.0.0&type=5)**  
    Create promotions based on your brand-specific parameters to configure and evaluate rules in bulk. Instead of using predefined retail templates, use decision tables to define custom business logic with multiple input conditions and automatically apply the appropriate rewards.
- **[Validate Coupon Codes Before Customers Apply Them](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_coupon_validation.htm&release=264.0.0&type=5)**  
    Improve the checkout experience for promotions with multiple coupons by supporting manually entered coupon codes. Automatically check whether a customer's inputted code is valid and applicable to their current cart before applying the discount. The new Coupon Validation API quickly evaluates coupon existence, active date ranges, redemption limits, and cart-level eligibility.
- **[Exclude Specific Products and Categories from All Promotions in a Rule Library](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_exclude_products_categories.htm&release=264.0.0&type=5)**  
    Marketing managers can set up promotions faster and prevent configuration errors such as accidentally discounting low-margin merchandise, gift cards, or product launches. Instead of manually adding exclusions to every new promotion rule, create a global category for items that must never qualify for eligibility and discounts. At checkout, the Eligible Promotions API and the Promotion Evaluation and Execution API automatically skip these items so discounts apply only to the remaining eligible cart amount.
- **[Apply Rewards to All Eligible Products or Categories in Buy X, Get Y Promotions](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_eligible_products_category.htm&release=264.0.0&type=5)**  
    Reduce manual configuration on your Buy X, Get Discount on Y + Rewards promotions by selecting All Eligible Products or All Eligible Categories instead of adding each reward individually. Previously available only for Unit Price Discount templates, this option now extends to line-level Buy X, Get Y templates when Promotion Evaluation and Execution is turned off.
- **[Give External Systems Access to Promotion Details with the Promotion Summary API](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_promotion_summary.htm&release=264.0.0&type=5)**  
    Give external systems direct access to clear, readable promotion details without opening the Global Promotions Management console. Retrieve promotion rules, eligibility criteria, and configuration details programmatically to reduce manual lookups and keep connected systems informed.
- **[Show Customers Applicable Promotions When Browsing with Promotion Eligibility Rules API](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_promotion_eligibility_rules_api.htm&release=264.0.0&type=5)**  
    Shows customers the promotions that apply to each product as they browse. Use Promotion Eligibility Rules API to evaluate the products on a product list or detail page against your promotions’ eligibility conditions.
- **[New and Changed Objects in Global Promotions Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_new_and_changed_object.htm&release=264.0.0&type=5)**  
    Do more with the updated Global Promotions Management objects.