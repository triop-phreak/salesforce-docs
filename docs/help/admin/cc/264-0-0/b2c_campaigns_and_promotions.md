---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c287378d93440501e84257214772db83957eb60b88ad67e49da236f38feba6de
title: Campaigns and Promotions in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_campaigns_and_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_campaigns_and_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45cc37725a489caadacc52b60be1250c74f5a61c0997c233c4f35f61f1249ae2
description: In the Business Manager Online Marketing module, create campaigns and A/B tests that act as wrappers, containing experiences that include promotions, content slots, and sorting rules. Slot configurations and sorting rules, however, don't require assignment to campaigns or A/B tests to take effect. Slot configurations can be scheduled outside the context of an A/B test. A default sorting rule can be set for a category in a storefront catalog outside the context of a campaign or A/B test.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Campaigns and Promotions in B2C Commerce

In the Business Manager Online Marketing module, create campaigns and A/B tests that act as wrappers, containing experiences that include promotions, content slots, and sorting rules. Slot configurations and sorting rules, however, don't require assignment to campaigns or A/B tests to take effect. Slot configurations can be scheduled outside the context of an A/B test. A default sorting rule can be set for a category in a storefront catalog outside the context of a campaign or A/B test.

Use campaigns to define a schedule for multiple experiences and to define qualifiers, such as coupons, for multiple promotions or sorting rules. When an experience is assigned to a campaign, its schedule and qualifiers can only refine those of the containing campaign. A campaign is defined in the context of a site and isn’t shared among sites. A campaign can be enabled or disabled. A disabled campaign is inactive and not available to consumers. Enabled promotions contained within a disabled campaign are also inactive. Extend campaigns with custom attributes to meet your specific business requirements.

A promotion contains a rule that defines the type of promotion, conditions, and discounts, and can be extended with custom attributes to support your business requirements. If you delete a product, category, or shipping method that is associated with a promotion, that promotion (and its rule) isn't deleted.

In B2C Commerce, there are three promotion classes, or ways to define a promotion discount, product, order, and shipping.

B2C Commerce [processes promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_processing.htm&release=264.0.0&type=5 "When processing promotions, B2C Commerce generates a list of active promotions based on parameters such as customer, source code, and coupon code products. This list isn't just for applying promotions to a basket. It also to present potential promotions to shoppers, such as on a product details page.") in a specific priority order at specific times during the order process. Available [promotions analytics and reports](https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_and_reporting_for_promotions.htm&release=264.0.0&type=5 "Salesforce B2C Commerce reports on promotions via analytics reports, the debug logger, and system logs.") include processing reports, conversion reports, and system logs.

You can also customize promotions using B2C Commerce development tools.

- **[Additional Resources for B2C Commerce Campaigns and Promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_campaigns_promotions_resources.htm&release=264.0.0&type=5)**  
    We've prepared some resources to help you optimize your experiences with campaigns and promotions in B2C Commerce.
- **[Create Campaigns and Promotions in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_campaigns_and_promotions.htm&release=264.0.0&type=5)**  
    To create a complete marketing and promotional campaign, start by setting an overall goal and then break down the tasks involved.
- **[Create a Campaign in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_campaign.htm&release=264.0.0&type=5)**  
    A campaign acts as a wrapper for your promotions and qualifiers. When you create a campaign, define a schedule and qualifiers for an entire group of promotions or slot configurations.
- **[Create a Promotion in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_promotion.htm&release=264.0.0&type=5)**  
    To create product, shipping, and order promotions, the overall steps are the same, but with different rule specifications.
- **[Create a Product Promotion Rule in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_product_promotion_rules.htm&release=264.0.0&type=5)**  
    Product promotion rules apply to standard products, variation products, product bundles, and product options.
- **[Controlling Promotions in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_controlling_promotions.htm&release=264.0.0&type=5)**  
    In Salesforce B2C Commerce, control how promotions apply.
- **[How Customers Qualify for Promotions for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_qualifiers.htm&release=264.0.0&type=5)**  
    In B2C Commerce, there are three ways a customer can qualify for a promotion.
- **[Promotions and Taxation for B2C Commerce Promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_promotions_and_taxation.htm&release=264.0.0&type=5)**  
    When creating promotions, consider the effects of tax calculations.
- **[B2C Commerce Promotion Considerations](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_considerations.htm&release=264.0.0&type=5)**  
    Keep certain considerations in mind as you implement promotions in your storefront application.