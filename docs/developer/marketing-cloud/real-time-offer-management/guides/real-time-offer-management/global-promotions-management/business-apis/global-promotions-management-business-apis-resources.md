---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b6bb997daa2ee7808be2ba1d680cb934e52f41dac501a67bf86d988a8a0664d
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/business-apis/global-promotions-management-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/global-promotions-management-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 028ad2638e3fc91cc5b8cd3c04fa19c82c9d1c181497d0732a8b015ae97d039b
products:
  - Marketing
---

# Resources

Learn about the available Global Promotions Management API resources.

-   **[Promotions Creation (POST, PUT)](https://developer.salesforce.com/docs/loyalty/resources/connect-resources-unified-promotions.md)**  


    Create a promotion based on the provided promotion limits and eligibility conditions.

-   **[Promotion Details (GET, PUT)](https://developer.salesforce.com/docs/loyalty/resources/connect-resources-unified-promotion-details.md)**  


    Retrieve the details of a promotion. Update a promotion record.

-   **[Promotion Configuration (GET)](https://developer.salesforce.com/docs/loyalty/resources/connect-resources-promotion-configuration.md)**  


    View configuration of a promotion, including its definition, eligibility criteria, rules, limits, and related rule library version. The Promotion Configuration API enables developers and system integrators in your company to view the configuration of active promotions in your Salesforce org and export the configuration to external systems such as offline point-of-sale (POS) systems.

-   **[Promotion Rule Configuration (GET, POST)](https://developer.salesforce.com/docs/loyalty/resources/promotions/connect-resources-promotion-rule-configuration.md)**  


    Create the rule configuration or fetch the rule configiration details for a given promotion ID. This API defines how a promotion works by combining eligibility criteria (what customers must di), rewards logic (what customers receive), target audience (who receives the reward), and template driven behavior. Each promotion can contain multiple rules, ordered by priority.

-   **[Promotion Recommendations (POST)](https://developer.salesforce.com/docs/loyalty/resources/connect-resources-recommended-promotion.md)**  


    Retrieve the list of promotions recommended for a customer or a loyalty program member based on the product and personalization point.

-   **[Promotion Evaluation and Execution (POST)](https://developer.salesforce.com/docs/loyalty/resources/promotions/connect-resources-promotion-execution.md)**  


    Evaluate cart details and return the adjusted price of cart and line items after applying eligible promotions based on the selected promotion evaluation and execution method.

-   **[Eligible Promotions List (POST)](https://developer.salesforce.com/docs/loyalty/resources/connect-resources-eligible-promotions.md)**  


    Get eligible promotions and their associated rewards for a cart and its line items, or for a Loyalty Program Member. When used in a Loyalty context, this resource checks PromotionPartyUsage for the member and excludes promotions whose usage limit is reached.

-   **[Promotion Reward Application (POST)](https://developer.salesforce.com/docs/loyalty/resources/promotions/connect-resources-promotion-rewards.md)**  


    Create and process transaction journals for customer orders, and apply the relevant promotions for the orders.

-   **[Promotion Enrollment (POST)](https://developer.salesforce.com/docs/loyalty/resources/promotions/connect-resources-promotion-enrollment.md)**  


    Enrolls a customer in an enrollment-eligible promotion.

-   **[Coupon Usage Decrease (POST)](https://developer.salesforce.com/docs/loyalty/resources/connect-resources-coupon-usage-decrease.md)**  


    Decrease the usage count of a list of coupons.

-   **[Coupon Usage Increase (POST)](https://developer.salesforce.com/docs/loyalty/resources/connect-resources-couponusageincrease.md)**  


    Increase the usage count of a list of coupons.

-   **[Clone Promotion (POST)](https://developer.salesforce.com/docs/loyalty/resources/connect-resources-deep-clone-promotion.md)**  


    Clone an existing promotion along with its associated records


