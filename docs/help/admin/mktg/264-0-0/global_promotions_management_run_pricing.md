---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6277174a52e1ef6a4f036a897031348513c231506be4038da312b72e50b0872b
title: Run Pricing Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_run_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6947d46ad4978001c09d1dab160b7edf56455171c15db02753f02848faaa730a
description: After marketing managers activate a promotion that uses pricing promotion templates, system integrators can integrate business APIs with external systems. The APIs show customers the promotions that their carts are eligible for and to apply the promotions that customers select for their cart.
products:
  - Marketing
release: "264"
---
# Run Pricing Promotions

After marketing managers activate a promotion that uses pricing promotion templates, system integrators can integrate business APIs with external systems. The APIs show customers the promotions that their carts are eligible for and to apply the promotions that customers select for their cart.

- **[Eligible Promotions API](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_eligible_api.htm&release=264.0.0&type=5)**  
    Use the Eligible Promotions API to provide customers with a list of pricing promotions that are eligible for customer carts. The API can get the list of eligible promotions for contacts, accounts, and loyalty program members.
- **[Promotion Evaluation and Execution API](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_eval_api.htm&release=264.0.0&type=5)**  
    The Promotion Evaluation and Execution API evaluates cart details and returns the adjusted price of cart and line items after applying eligible promotions based on the selected promotion evaluation method.
- **[Coupon Usage APIs](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_coupon_usage_api.htm&release=264.0.0&type=5)**  
    Use the Coupon Usage APIs to accurately track the usage of coupons by customers. When customers select a coupon for their cart, use the Coupon Usage Increase API to increase the coupon usage count. If a customer removes a selected coupon from their cart, use the Coupon Usage Decrease API to revert the coupon usage count.
- **[Promotion Reward Application API](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_reward_application_api.htm&release=264.0.0&type=5)**  
    Issue non-pricing rewards and update promotion and customer limits after customers place their orders.
- **[Promotion Configuration API](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_promotion_configuration_api.htm&release=264.0.0&type=5)**  
    Use the Promotion Configuration API to access and export active promotion configurations.
- **[Promotion Enrollment API](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_promotion_enrollment_api.htm&release=264.0.0&type=5)**  
    Use the Promotion Enrollment API to enroll a customer in a promotion and create an enrollment record. To provide a seamless experience, integrate this API with external systems such as shopping sites and mobile apps that manage customer profiles.
- **[Coupon Validation API](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_coupon_validation_api.htm&release=264.0.0&type=5)**  
    Use the Coupon Validation API to verify manually entered coupon codes before applying discounts. Validating coupons upfront—rather than waiting until checkout—gives customers immediate feedback on whether their code works. The API checks if the coupon exists, is active, hasn't reached redemption limits, and if the cart is eligible for the promotion.
- **[Workflow to Run Pricing Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_workflow.htm&release=264.0.0&type=5)**  
    Review the workflow for how multiple APIs work together to show customers the promotions their carts are eligible for and to apply the promotions that customers use for their orders. The workflow differs depending on whether your company's promotions use coupons or not.
- **[Run Pricing Promotions for Global Audiences](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_promotions_for_global_audiences.htm&release=264.0.0&type=5)**  
    If your promotions are translated in different languages, Get Eligible API and Promotion Evaluation and Execution API show the promotional details in the translated languages. The promotion’s display language depends on the default language of the user who runs the API.