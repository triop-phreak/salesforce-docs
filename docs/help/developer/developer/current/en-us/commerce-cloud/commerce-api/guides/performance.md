---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fc4b0e06e89996d27db129dedb254ab9a0115db4c27d4aad4d3c2f29d11acf2
title: Shopper API Performance and Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/performance.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/performance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c37e670c6b44501724309afa9b3d858abeb33ce43c48db38b18e0e91742bc733
products:
  - B2C Commerce
---
# Shopper API Performance and Best Practices

Optimize your shopper experience and B2C Commerce instance operations using the following Shopper API performance best practices. The choices you make in API implementation, testing, and monitoring all significantly influence storefront performance.

The best practices provided in this article focus on Shopper API performance. Some of this information also applies to SCAPI Admin APIs, but some of it does not, for example: the hook-related information.

For Composable Storefront performance guidance, see [Performance Guide for Composable Storefronts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/perf-guide.html).

**note:** Performance is an important aspect for your APIs, not only to allow your customers to navigate through your storefront quickly and purchase items with ease, but also to avoid impact to your storefront when APIs do not respond within the specified time limit. Shopper APIs must respond in under 10 seconds, or a HTTP 504 timeout response is returned and users will not be able to complete transactions due to these errors.

## SCAPI Performance Responsibilities

When you build a feature, you must decide which APIs you will use to build it:

- Shopper APIs (out-of-the-box)
- Shopper APIs with hooks
- Custom APIs

This decision impacts performance and the amount of performance-related work that you must do. SCAPI performance is a shared responsibility, which is summarized in the following table:

| API Type                      | Performance Testing Responsibilities                                                                                                  | Performance Notes                                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Shopper APIs (out-of-the-box) | Salesforce: <ul><li>Shopper API code</li></ul>You:<ul><li>Your catalog</li><li>Parameters you send</li></ul>                          | Salesforce tests the Shopper APIs to ensure that they are performant.                                                                        |
| Shopper APIs with hooks       | Salesforce: <ul><li>Shopper API code</li></ul>You:<ul><li>Your catalog</li><li>Parameters you send</li><li>Your custom code</li></ul> | Hooks are slower than the out-of-the-box (OOTB) Shopper APIs because using hooks includes both the Shopper API code and your customizations. |
| Custom APIs                   | You:<ul><li>Your catalog</li><li>Parameters you send</li><li>All API code that you write</li></ul>                                    | Performance testing efforts increase as code size increases.                                                                                 |

## Shopper API Implementation Best Practices

Use the out-of-the-box (OOTB) Shopper APIs when the provided functionality is sufficient.

For example, let's say you're building a storefront and you want to display a list of products. You can typically accomplish this with existing Shopper Search or Shopper Products API functionality.

When you call Shopper APIs, pay attention to:

### Catalog size

The larger your catalog, the longer certain platform requests take, for example: if you search using Shopper Products, searching a small number of products is faster than searching a large number of products.

Make sure you understand your catalog data and test for worst-case scenarios. Some Shopper APIs return responses that aren't paginated, such as categories and variants, which can result in very large response sizes.

For example: you call [`getCategories`](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products?meta=getCategories) with `levels=2` and `id=root`. If your category tree includes thousands of categories, the resulting response is large. Or, you call [`getProducts`](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products?meta=getProducts) with `expand=variants` for a pair of pants that can vary by fit, waist, inseam, colors, washes, rise, and stretch. This could easily produce a huge response!

### Response size

Bigger responses take longer to retrieve and transfer.

Response size is impacted by:

- Your catalog and number of objects
- Expansions
  - Many Shopper APIs support expansions, which is the ability to query related objects. Expansions also increase retrieval and transfer time.
- Custom attributes
  - Use custom attributes to extend system objects. Use `select` or hooks to remove attributes you don't need.

Use the [`select`](https://developer.salesforce.com/docs/commerce/commerce-api/guide/scapi-property-selection.html) or `expand` parameters to only select the response properties you need. For complex response filtering, use modify hooks.

Make sure that your API client is configured to request [compressed](https://developer.mozilla.org/en-US/docs/Web/HTTP/Compression) resources.

### Caching

Expansions impact cache effectiveness as some expansions can only be cached for a short amount of time. If you must use an expansion with low cache time, like `availability`, which can only be cached for 60 seconds, consider making an additional request to retrieve it when needed. This is especially important for API endpoints you call frequently, like [_product search_](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=productSearch) and [get products](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products?meta=getProducts). For details, see [Default Cache Expiration and Personalization Settings](https://developer.salesforce.com/docs/commerce/commerce-api/guide/server-side-web-tier-caching.html?q=caching#default-cache-expiration-and-personalization-settings).

**note:** If no expand parameter is specified, all expansions are considered selected. For more details, see ["expand" Parameter Impact on Cache Hit Rates](https://developer.salesforce.com/docs/commerce/commerce-api/guide/server-side-web-tier-caching.html#expand-parameter-impact-on-cache-hit-rates).

Be careful about adding intermediate caches on top of B2C Commerce APIs. Most API responses can be [personalized](https://developer.salesforce.com/docs/commerce/commerce-api/guide/server-side-web-tier-caching.html#personalized-caching), which means it isn't possible to use only the URL as the cache key in an upstream caching system like NGINX or a stacked CDN.

In Production Business Manager, the SCAPI zone includes HTTP and security analytics. A data replication, or invalidating the site page cache in Business Manager, also purges the SCAPI CDN cache. If you suspect the cache is outdated, purge it by tag or path in the [SCAPI zone](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&type=5) or with [cachePurge](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=cachePurge).

## Hook Implementation Best Practices

If a Shopper API exists, but it doesn't have all the data or functionality you need, extend it using hooks.

APIs that include hooks are always slower than APIs without hooks, because there is additional code to execute. With hooks, the Shopper APIs and your hook customizations are being run. If you're adding hooks, you are responsible for the performance of your code, so make sure you perform adequate performance testing to make sure that the code you're using is performant.

Hooks are extensions to system logic, and these extensions run whenever the applicable API logic is run. For example, Shopper API code runs frequently, so make sure you:

- Follow the best practices previously listed in [Shopper API Implementation Best Practices](#shopper-api-implementation-best-practices).
- Use the [code profiler](https://developer.salesforce.com/docs/commerce/commerce-api/guide/code-profiler.html) to view the performance of your hooks.
- Consider whether your hook logic impacts how long a response can be cached. Modify the out of the box caching if required using the [Script API](https://developer.salesforce.com/docs/commerce/commerce-api/guide/server-side-web-tier-caching.html#change-cache-settings-programmatically).
- Minimize calls to external systems. If you must call out to an external service, use the [service framework](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-webservices.html) and ensure the associated service's profile has aggressive timeout and circuit breaking settings. Review whether it is possible to [import](https://help.salesforce.com/s/articleView?id=cc.b2c_import_and_export.htm&language=en_US&type=5) the external data into your B2C instance rather than requesting it at runtime.
- Consider caching expensive operations in a [custom caches](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-custom-caches.html). Custom caches are limited to 20B total and 128KB per entry. If these limits are exceeded, a warning is returned. For custom cache details, see [Custom Caches](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-custom-caches.html).

**note:** Hook performance is negatively impacted with complex promotions that involve a large number of retrievals. Make sure you work with your merchandising team to [optimize promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_best_practices.htm&type=5).

## Custom API Best Practices

Use Custom APIs when no equivalent Shopper API exists for what you want to do. This involves code that you write, so make sure you perform adequate performance testing for your Custom APIs.

- Follow the best practices previously listed in [Shopper API Implementation Best Practices](#shopper-api-implementation-best-practices) and [Hook Implementation Best Practices](#hook-implementation-best-practices).
- With custom APIs, you are responsible for caching. Consider whether responses from your API are suitable for caching, and if so, use the [Script API](https://developer.salesforce.com/docs/commerce/commerce-api/guide/custom-api-caching.html) to make sure that the platform caches them.
- Use [remote includes](https://developer.salesforce.com/docs/commerce/commerce-api/guide/custom-api-remote-includes.html) where applicable to create reusable response fragments that you can cache separately, such as promotion details or product information.

## Test and Measure Your APIs

Measure the speed of your endpoints, hooks, and Custom APIs. Slow responses impact shopper experience and also make your storefront instance work harder. Your storefront can serve far more fast responses than slow responses.

- For SCAPI response time constraints, see [Error Codes](https://developer.salesforce.com/docs/commerce/commerce-api/guide/error-response-codes.html).
- For help resolving request timeouts, see [Troubleshoot Request Timeouts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/timeout-troubleshoot.md).

Check your API performance with your initial implementation, but also implement continuous monitoring after building them, as performance is an ongoing concern. Two key performance testing approaches are laboratory testing and field testing.

Laboratory testing involves setting up ongoing performance tests against specific endpoints and measuring the results. If performance drops, an alarm (such as an email) alerts your team to review it. This is typically done in Continuous Integration environments.

Field testing measures the performance of actual API calls in real-world usage. For details, see [Reports and Dashboards Technical Timing SCAPI](https://help.salesforce.com/s/articleView?id=cc.b2c_technical_scapi_dashboard.htm&type=5) page.

### Laboratory Testing

Laboratory testing uses controlled conditions to test out API changes, for example, testing it in rapid succession to make sure that you haven't regressed performance and that performance meets acceptable standards before deployment.

Integrate laboratory testing into your continuous integration (CI) to create tests that record timing information, for example: create a test that makes multiple requests to your APIs.

If performance is too slow:

- See [collect request details](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/scapi-logs-request-tracking.md#collect-detailed-request-information) for how to inspect and track Shopper API, hook, and Custom API call times.
- Use the [code profiler](https://developer.salesforce.com/docs/commerce/commerce-api/guide/code-profiler.html) to investigate timing bottlenecks in your code.

### Field Testing

Field testing measures performance in a live environment after deployment, for example: measuring how long requests take from different shoppers. This helps you understand what is happening with your API calls and check for edge cases or other unexpected issues that you missed in laboratory testing.

#### Reports and Dashboards

Use The Account Manager **Technical Timing** tab and **SCAPI** tab to view how your APIs and controllers are operating at scale. This information shows:

- Average response time over time, number of requests, and status codes
- Performance distribution:

  - Drill down to view the performance and behavior of specific APIs, including Custom APIs. For example, look at an API family, such as Shopper Baskets, and drill into endpoints within that API family. Also view and drill into custom APIs, and sort by the most frequently called endpoints to see average response times.

- Trends:
  - Monitor trends over time and after important code changes. For example, overlay data with code changes to evaluate whether your code changes regressed performance.

Helpful questions to ask:

- Did response time increase because I made a code change?
- Did response time increase because people are searching for different things?

#### Code Profiler

To understand and address timing bottlenecks, use the [code profiler](https://developer.salesforce.com/docs/commerce/commerce-api/guide/code-profiler.html).

## Next Steps

- [Secure Your Site](https://developer.salesforce.com/docs/commerce/commerce-api/guide/security.html)
