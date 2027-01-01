---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd02c09331ac1e249f5804f5d0a8372e90280357b31aaaf5e6143639217885f6
title: A/B Test Key Metrics for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_testing_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 015994ccbd7d057a924cc1aa5024a04bcf4b4f7a396afc28266498f96566e34d
description: B2C Commerce A/B testing collects basket, checkout, order, revenue, and discount metrics for each test segment. The key metric you choose appears at the top of the test results and triggers the confidence level email.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Test Key Metrics for B2C Commerce

B2C Commerce A/B testing collects basket, checkout, order, revenue, and discount metrics for each test segment. The key metric you choose appears at the top of the test results and triggers the confidence level email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use this information when you select **Key Metrics** in [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.") and when you review results in [View A/B Test Results for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5 "View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.").

B2C Commerce A/B testing collects metrics in these categories.

## Basket Metrics

B2C Commerce collects these basket metrics for each test segment:

 
| Metric | Description |
| --- | --- |
| Baskets | Number of sessions where one or more products were added to the basket |
| Basket Rate | Baskets per visit |
| Additions to Baskets | Number of products added to the basket |
| Average Additions per Basket | Average number of products added per basket |
| Units Added to Baskets | Number of product units added to the basket |
| Average Units Added per Basket | Average number of units added per basket |

## Checkout Metrics

B2C Commerce collects these checkout metrics for each test segment:

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important To capture checkout metrics, add the StartCheckout pipelet to the checkout controller. Otherwise, checkout metrics remain at 0.

 
| Metric | Description |
| --- | --- |
| Checkouts | Number of checkouts started |
| Checkout Rate | Checkouts per visit |

## Order Metrics

B2C Commerce collects these order metrics for each test segment:

 
| Metric | Description |
| --- | --- |
| Orders | Number of orders placed |
| Conversion Rate | Orders per visit |
| Units | Number of units in placed orders |
| Average Units per Order | Average number of units in placed orders |
| Average Units per Visit | Average number of units per visit |
| Sales Velocity | Units per test length in hours |

## Revenue Metrics

B2C Commerce collects these revenue metrics for each test segment:

 
| Metric | Description |
| --- | --- |
| Revenue | Revenue of placed orders |
| Average Revenue per Visit | Average revenue of placed orders per visit |
| Average Order Value | Average amount of revenue per placed order in site currency |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note

When a site supports multiple currencies, B2C Commerce collects raw data values across all sessions, regardless of session currency. B2C Commerce converts currency values into the site's default currency. If a shopper places an order during an A/B test, A/B test statistics reflect the converted monetary value.

## Discount Metrics

B2C Commerce collects these promotion discount metrics for each test segment:

 
| Metric | Description |
| --- | --- |
| Total Discount Amount | Total amount of promotion discounts applied in placed orders |
| Average Discount Amount | Average amount of promotion discounts applied per placed order |
| Discount Amount with Coupon | Total amount of coupon promotion discounts in placed orders |
| Average Discount Amount with Coupon | Average amount of coupon promotion discounts applied per placed order |
| Discount Amount Without Coupon | Total amount of non-coupon promotion discounts in placed orders |
| Average Discount Amount Without Coupon | Average amount of non-coupon promotion discounts applied per placed order |

## How the Key Metric Is Used

The key metric appears at the top of the list on the **Results** tab. When the key metric reaches a 95% confidence level, B2C Commerce sends an email to the recipients configured on the test. For details, see [View A/B Test Results for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5 "View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.").

## When Metrics Are Calculated

B2C Commerce calculates A/B testing metrics only after a shopper participates in the test. For example, a shopper adds items to the cart before participating in the test and then places an order. The add-to-cart events don't count for the test, but the order and revenue do. To choose when participation starts, see [A/B Test Participation Triggers for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participation_triggers.htm&release=264.0.0&type=5 "A participation trigger is the shopper action that places a shopper in an A/B test, such as entering the site, viewing a category page or the homepage, or calling a pipeline. Choose the trigger that matches where shoppers see the test experience, because B2C Commerce calculates metrics only after a shopper participates.").

B2C Commerce updates A/B testing metrics within 10 minutes on a Production instance. On Staging instances, B2C Commerce updates metrics daily overnight. This setting is not configurable.

#### See Also

- [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.")