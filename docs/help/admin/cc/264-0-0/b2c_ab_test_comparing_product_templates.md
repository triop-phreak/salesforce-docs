---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cc5a67ba1d70d5c500bc8e11a20fcd6a9e021c695a3ad5b02e84bda4828f019
title: "Example: Compare Product Templates with an A/B Test"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_comparing_product_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_product_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12faac071437c9cb09d325b597052733463546ff1f06ade8599148a7591ff0da
description: Use an A/B test to find out whether a more prominent placement of product reviews on product detail pages increases additions to baskets. This example requires a developer to create the alternate template.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Example: Compare Product Templates with an A/B Test

Use an A/B test to find out whether a more prominent placement of product reviews on product detail pages increases additions to baskets. This example requires a developer to create the alternate template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Product reviews are important, and you want the reviews to have a more prominent placement on product detail pages. To find out whether the new placement affects revenue, you ask a developer for help. The developer builds the alternate layout, and then you configure the test.

To create a test like this one, see [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.") and [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see."). To learn how custom template scripting works, see [Custom A/B Testing and Caching for Developers in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_for_developers.htm&release=264.0.0&type=5 "To use more than promotions, sorting rules, and slots to create a unique A/B testing user experience, use the Salesforce B2C Commerce APIs. Configure page caching so that A/B test experiences display correctly.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Your customized implementation can use different templates from this example.

## Developer Changes

The developer copies the product detail template `pt_productdetails.isml` from Studio. Then, the developer modifies the copy to include the new or the old layout by using the scripting API. The scripting API helps determine the active test group for the customer (`ABTestMgr.isParticipant`). The new layout differs significantly from the original layout, but the developer only wants to test it on a few selected products.

- The developer changes the product detail page pipeline (`Product-Show`). The pipeline calls `product.isml`, which calls `pt_productdetails.isml`. This pipeline dynamically selects the copied product detail page template for products of brand `MyBrand` and the old one.
- The developer uses remote includes for dynamic inclusion of the new or old template for each customer.

## Test Configuration

Configure the test in Business Manager. The test is called `Product-reviews`.

  
| Setting | Value | Why |
| --- | --- | --- |
| Notifications | An email address | B2C Commerce sends an email when the key metric reaches statistical significance. Enable the test and enter an optional description for your own use. |
| Key metric | **Additions to Baskets** | You expect the product review placement to result in more additions to the basket. |
| Participation expiration | **Per Customer**, for the life of the test | A slot on the product detail page always appears, regardless of the test group that the customer is assigned to. |
| Schedule | 1 week | — |
| Qualifier | `Everyone` customer group | Any customer who views the product detail page can be a participant. |
| Segments | Two segments, each allocated 50%, with no test segment experiences. For one segment, click **New Test Segment** and enable **Custom Template Scripting**. | The template and pipeline changes supply the experience, not Business Manager. |

## Results

The developer stages the test to production in concert with the cartridge changes containing the templates and pipeline. After 5 days, the developer checks the results. The old template seems to result in more additions to baskets than the new template, not the results expected. The developer extends the test on production for an extra week, and after five more days concludes that the old template results in more `Add to Baskets`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Salesforce B2C Commerce doesn't compute statistical significance when the control group outperforms the test segments.

On production, the developer changes the end date of the test to the previous day. The changed templates and pipeline remain in place. However, all traffic now sees the old template because customers are no longer considered participants in the test group that shows the new template. The developer also coordinates a rollback of the template and pipeline changes to cache the old template as it was before.

When the merchant reviews the results, the more prominent location of the product reviews pushed the Add to Cart button too far down the page. The merchant asks the developer to create a test that accounts for the locations of both of these elements.

#### See Also

- [Custom A/B Testing and Caching for Developers in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_for_developers.htm&release=264.0.0&type=5 "To use more than promotions, sorting rules, and slots to create a unique A/B testing user experience, use the Salesforce B2C Commerce APIs. Configure page caching so that A/B test experiences display correctly.")
- [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.")
- [A/B Test Examples for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_examples.htm&release=264.0.0&type=5 "Review examples of A/B tests for promotions, content slots, search sorting, and product templates.")