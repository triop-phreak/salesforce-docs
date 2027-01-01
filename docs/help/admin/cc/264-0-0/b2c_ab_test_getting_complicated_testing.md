---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ce0f9c997b7cff36b27cfd0df312d2d43cc4cdee7ca46c7b43e9adb8327b5f
title: "Example: Test Multiple Slot Combinations with an A/B Test"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_getting_complicated_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_getting_complicated_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90c4dbf43c9ef886a0c6f1750a7a89e8516e2ea9a8ccf89f50a9be4cbc9f6001
description: "Use one A/B test to measure two changes at once: the order of recommended products and the background image in a home page slot. This example uses four segments to test every combination when there isn't time to run separate tests."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Example: Test Multiple Slot Combinations with an A/B Test

Use one A/B test to measure two changes at once: the order of recommended products and the background image in a home page slot. This example uses four segments to test every combination when there isn't time to run separate tests.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You want to know how the order of four recommended products and the background image for a home page slot affect additions to baskets. There's a limited time to perform the test, and you can't run the tests one after the other. Complete these tasks in the Staging instance.

To create a test like this one, see [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.") and [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.").

## Test Configuration

  
| Setting | Value | Why |
| --- | --- | --- |
| A/B Test ID | `recommended-products` | Identifies the test in the A/B Tests list. Enable the test and enter an optional description. |
| Notifications | An email address | B2C Commerce sends an email when the key metric reaches statistical significance. |
| Key metric | **Additions to Baskets** | Measures the effect of each combination on shoppers adding products to the basket. |
| Participation expiration | Expires along with sessions | — |
| Schedule | 1 week | — |
| Qualifier | `Everyone` customer group | — |
| Segments | Four segments plus a control group, each allocated 20% | Each segment tests one combination of background image and product order. Four segments cover every combination of two images and two product orders. |

## Slot Configurations

In Content Slots, under Global Slots, create four slot configurations, one for each order of recommended products and background image.

   
| ID | Content Type | Content | Template |
| --- | --- | --- | --- |
| bgImage-1 | Content Asset | Image-1 | slots/product/verticalcarousel.isml |
| bgImage-2 | Content Asset | Image-1 | slots/product/verticalcarousel.isml |
| Product-1 | Product | product1, product2, product3, product4 | slots/product/verticalcarousel.isml |
| Product-2 | Product | product1, product2, product3, product4 | slots/product/verticalcarousel.isml |

## Segment Assignments

Return to the test and assign the corresponding slot configurations to the test segments. Each segment has the image applying first and the product order second.

  
| Segment ID | Content Asset Slot | Product Slot |
| --- | --- | --- |
| recommended-products-1 | bgImage-1 | Product-1 |
| recommended-products-2 | bgImage-1 | Product-2 |
| recommended-products-3 | bgImage-2 | Product-1 |
| recommended-products-4 | bgImage-2 | Product-2 |

## Results

Replicate the test to production and run it for the week. When the test ends, you see these differences:

- One recommended order of products leads to more Additions to Baskets than the other.
- One background image leads to more Additions to Baskets than the other.

The combination of the better product order and background image shows a statistically significant difference in Additions to Baskets over the other combinations. Use the most effective combination for an upcoming change to the homepage slot content.

#### See Also

- [A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_segments.htm&release=264.0.0&type=5 "A test segment is a group of A/B test participants who see a specific storefront experience in B2C Commerce. Each test has a control group that sees the unchanged storefront and up to four other test segments that see changes such as different promotions, slot content, or sorting rules.")
- [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.")
- [A/B Test Examples for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_examples.htm&release=264.0.0&type=5 "Review examples of A/B tests for promotions, content slots, search sorting, and product templates.")