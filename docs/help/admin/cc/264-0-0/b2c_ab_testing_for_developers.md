---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45f055a04e1cf2df13b8d31ecf737121945268a85dc677e685321d8d2df1a8cc
title: Custom A/B Testing and Caching for Developers in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_testing_for_developers.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_for_developers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 020e55aadfed8216039e3c87dc1c6fb685c368f1641d9d13bb02558dafd7d837
description: To use more than promotions, sorting rules, and slots to create a unique A/B testing user experience, use the Salesforce B2C Commerce APIs. Configure page caching so that A/B test experiences display correctly.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Custom A/B Testing and Caching for Developers in B2C Commerce

To use more than promotions, sorting rules, and slots to create a unique A/B testing user experience, use the Salesforce B2C Commerce APIs. Configure page caching so that A/B test experiences display correctly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For each test segment, include effects in templates that change business logic, visual elements, or other user experiences based on test group participation. Use the `isParticipant` method of the [ABTestMgr](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_campaign_ABTestMgr.html) class in the B2C Commerce Script API to determine whether a shopper participates in a specific segment of a specific test. Then use this information in conditional logic to alter the experience for participants of the segment in various ways.

Configure a test group that has automatically applied effects, custom effects or both. Don't create a test segment without automatically applied effects (for example, sorting rules or promotions) or any custom effects via the scripting API. As a best practice, avoid creating this type of segment because it's the same as the control group and provides no useful results.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note B2C Commerce has no way to validate that custom effects have been applied for a test group.

To create a custom test experience for a test segment, enable the Custom Template Scripting setting for that segment within the Business Manager A/B test module. By enabling this setting, you’re notifying B2C Commerce that the specific A/B test segment includes more changes to the storefront that you implement in script. For example, to select a different price book, create a pipeline that makes a price book available to participants in a specific test group.

## Caching Impact of Custom Template Scripting

Assuming that every A/B test group can have a custom experience through a script leads to caching performance problems. These problems occur because B2C Commerce caches a different version of each page for participants in each A/B test segment. It caches different versions in case the script affects the segments differently. Instead, B2C Commerce assumes that only the segments where the _Custom Template Scripting_ setting is enabled cache separately.

If you write a script and don’t indicate that a segment has a custom experience, then the cached version of the page is based on the participating segment for the first storefront customer to access the page. Thereafter, all storefront customers get the page as if they were in that segment. If the first storefront customer isn't a participant in any test segments, then it eliminates custom experiences for that page for all test segments.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning If you use this setting but don't actually use a script, you can impact performance.

## Caching Rules for A/B Tests

If you apply personalized prices in an A/B test via promotions, use the personalization parameter `varyby="price_promotion"` in the iscache tag of the corresponding templates. Using this parameter makes sure that the personalized pages cache properly. We recommend, as a best practice, that you cache whenever possible. Uncached catalog, product, or search pages - whether A/B testing pages or regular pages - aren’t recommended because they degrade performance.

For example, use the following in your template if you apply personalized prices in an A/B test via promotions:

```markup
<iscache type="relative" minute="30" varyby="price_promotion"/>
```

By definition, the control group must contain no customization. If you introduce a custom experience for a control group, the pipeline/template containing the customization is no longer cacheable.

Caching has no general rule for all templates:

- If a template shows static content, cache it for a reasonably long period, such as 60 minutes.
- If a template is specific to each storefront customer, such as the cart contents, never cache it.
- If a template is personalized by price, promotion, search results order, or a custom A/B test experience, cache it using `varyby="price_promotion"`.

If you have an unpersonalized home page, for example, cache it for 60 minutes. A/B tests still work for the site. B2C Commerce places storefront customers in A/B test segments as expected despite the cached page, whether they view it right away or never see it.

If your search uses a sorting rule, cache your search results page with `varyby="price_promotion"` to account for the possibility of personalized sorting rules. Do this even if you have no A/B tests, or no A/B tests with sorting rule experiences. Campaigns can personalize the sorting rule for a search because of customer group, source code, or coupon qualifiers.

Using `varyby="price_promotion"` to cache pages isn't about A/B tests, but about personalization. A/B tests are one way to personalize. Slot caching is another way.

## Caching Slot Content for A/B Tests in B2C Commerce

Slot content personalization depends only on the customer groups and A/B test segments that apply for a storefront customer, and not the promotions or price books.

You can cache slot content for 60 minutes, for example, even if that content appears only to a specific customer group or A/B test segment. B2C Commerce renders that content specifically for that group or segment, and everyone in the group or segment sees the same content. If the content includes the storefront customer's name, you can't cache it for 60 minutes, because each customer sees a different name.

#### See Also

- [A/B Testing for B2C Commerce Known Issues](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_known_issues.htm&release=264.0.0&type=5 "Known issues affect how B2C Commerce assigns shoppers to A/B tests, counts metrics, and applies test experiences. Review them before you interpret test results.")
- [Example: Compare Product Templates with an A/B Test](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_comparing_product_templates.htm&release=264.0.0&type=5 "Use an A/B test to find out whether a more prominent placement of product reviews on product detail pages increases additions to baskets. This example requires a developer to create the alternate template.")