---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03ecb0b9956b000875ce16b890e4d4382b20ff8ac1235b98b3b3173d6dc4ec20
title: B2C Commerce Einstein Predictive Sort
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_predictive_sort.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_predictive_sort.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02cb5bded563fbd3b210d6b81974d964bdb4db3f7bd36353c6bed7bd8b3eb03b
description: B2C Commerce Einstein Predictive Sort calculates each shopper's affinity for your products and uses it in a B2C Commerce sorting rule to order search results and the product display grid.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Predictive Sort

B2C Commerce Einstein Predictive Sort calculates each shopper's affinity for your products and uses it in a B2C Commerce sorting rule to order search results and the product display grid.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Predictive Sort calculates the affinity of an individual shopper to your products and uses that affinity inside a B2C Commerce sorting rule. The result is a sort order for search results or the product display grid.

To calculate a shopper's affinity for products, Predictive Sort uses three data sources.

- Catalogs and products
- Order history
- Live customer clicks

B2C Commerce Activity Tracking tracks shoppers. Based on a shopper's behavior and affinity to products, B2C Commerce saves a cookie on their device that includes their assignment to specific products. This assignment can change within a session, and works for both registered and anonymous users.

As data is collected, Predictive Sort learns about each shopper and increases the personalized sorting experience for them.

When shoppers don't consent to tracking, Predictive Sort doesn't calculate a score for them. For more information, see [B2C Commerce Einstein Privacy and Consent](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_privacy_and_consent.htm&release=264.0.0&type=5 "Set the default tracking preference for your site, and review how opting out of tracking changes each B2C Commerce Einstein feature.").

Because Predictive Sort personalizes the sort for each shopper, it affects caching for template rendering and search requests. Before you add Predictive Sort to a sorting rule, have a developer review the performance considerations in the next section.

## Predictive Sort Performance Considerations in B2C Commerce Einstein

Because Predictive Sort personalizes the sort for each shopper, B2C Commerce doesn't cache search hit positions for requests that use it. Learn how this affects template rendering and search requests.

Predictive Sort doesn't affect `search-show` pipeline performance. It does change how B2C Commerce caches template rendering and search requests, which can affect page performance.

### Caching and Template Rendering in B2C Commerce Einstein

Because every shopper sees a personalized sort of their search result set (search hits), caching the position of the search-hits on the product grid isn't possible. B2C Commerce automatically overrides the related caching tag defined in the rendering template. You don't need to modify the caching setup in the rendering templates.

B2C Commerce disables caching of search hit positions in the grid by default only if requests include a sorting rule that includes the **Predictive Sort** sorting attribute. This behavior means that non-personalized sorting still uses the default caching configuration.

For example, if you assign the Predictive Sorting Rule as the default sorting rule to only the Sales Category, only caching for the Sales Category Product Listing Page is disabled. If you configure an A/B test with 5% traffic to the Predictive Sorting Rule, caching is disabled only for that 5% of requests.

### Caching and Search Requests in B2C Commerce Einstein

To use Predictive Sort, verify that your Internet Store Markup Language (ISML) templates use the `iscache` if attribute. To make sure search requests that use a sorting rule with Predictive Sort are no longer cached, change the template.

## Configure Predictive Sort in B2C Commerce Einstein

Add the Predictive Sort attribute to a sorting rule or a dynamic attribute in Business Manager so that B2C Commerce Einstein personalizes the sort order for each shopper.

Before you begin, make sure that a developer has validated that caching is invalidated when Predictive Sort applies as a sorting rule. For details, see [Predictive Sort Performance Considerations in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_predictive_sort.htm&release=264.0.0&type=5 "Because Predictive Sort personalizes the sort for each shopper, B2C Commerce doesn't cache search hit positions for requests that use it. Learn how this affects template rendering and search requests."). Developer documentation and reference materials are available in English only.

1. Use the Predictive Sort attribute in standard [sorting rules](https://help.salesforce.com/s/articleView?id=cc.b2c_sorting_rules.htm&release=264.0.0&type=5 "Use B2C Commerce sorting rules to control the order in which search results appear to help your customers quickly find the products they’re interested in.").
    1. To add a sorting rule, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Search** | **Sorting Rules** and click **New**.
    2. Click **Add** in the new sorting rule.
    3. Click the entry field down arrow.
    4. Select **Predictive Sort** in the Standard attributes section.
    5. For **Text Relevancy**, select **Yes** or **No**.
    6. Select the sorting direction: **Descending**.
    7. Click **Apply**.
2. Use the Predictive Sort attribute in a [dynamic sorting rule](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_sorting_rules.htm&release=264.0.0&type=5 "A dynamic attribute in B2C Commerce is an attribute whose value is calculated through a formula you create, allowing you to create weighted blends of different attributes to use when sorting.").
    1. Click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Search** | **Sorting Rules**, and click the **Dynamic Attributes** icon.
    2. On the Dynamic Attributes window, click **New** to add a new dynamic attribute, or select an attribute from the top section to edit.
    3. Click **Add**.
    4. Click the entry field down arrow.
    5. Select **Predictive Sort** in the Standard attributes section.
    6. Select the sorting direction: **Descending**.
    7. Select **Minimum** as the default value.
    8. Click **Apply**.

#### See Also

- [Turn On B2C Commerce Einstein Search Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_recommendations.htm&release=264.0.0&type=5 "Turn on B2C Commerce Einstein Search Recommendations in Search Preferences to give shoppers personalized, real-time type-ahead guidance.")
- [B2C Commerce Einstein Search Dictionaries](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_dict.htm&release=264.0.0&type=5 "B2C Commerce Einstein Search Dictionaries analyze the searches on your site and recommend synonym lists for terms that shoppers search for but aren't in your dictionaries. You can share dictionary data with other merchants to improve the recommendations.")