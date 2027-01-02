---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d1a00b9893ba0b193420e73abd42e42459456d2c1a2e9549fd4d908643ff5ee
title: Commerce LWR Storefront Performance Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-storefront-performance-best-practices.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-storefront-performance-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4308b7d0958ae8cad17ef58ba5e243c34c1e813f7f33a81ebd977ea77bc3c7ae
products:
  - B2B Commerce
---
# Commerce LWR Storefront Performance Best Practices

Great performance is critical to the success of your LWR Commerce storefront, as fast loading sites can have [3 to 5 times higher conversion rates](https://www.portent.com/blog/analytics/research-site-speed-hurting-everyones-revenue.htm) than slower sites.

Follow these recommended best practices to optimize your storefront's overall performance.

- [Performance Measurement Best Practices](#performance-measurement-best-practices)
- [CDN Caching Best Practices](#cdn-caching-best-practices)
- [Component Best Practices](#component-best-practices)
- [Image and Resource Optimization Best Practices](#image-and-resource-optimization-best-practices)
- [Network Optimization Best Practices](#network-optimization-best-practices)
- [Configuration Best Practices](#configuration-best-practices)

Also, if you are currently using an Aura storefront, we recommend that you [migrate](https://developer.salesforce.com/docs/commerce/lwr-migration/overview) to an LWR storefront for optimal performance.

## Performance Measurement Best Practices

Effective performance measurement is key to understanding and improving your storefront’s performance. Take measurements before and after each change to see its impact, analyze the results, and iterate accordingly.

Use industry-standard performance tools and metrics. Get familiar with [Core Web Vitals](https://web.dev/articles/vitals), which captures different facets of user-perceived performance, affecting how Google [ranks your storefront pages](https://developers.google.com/search/docs/appearance/page-experience).

To collect synthetic performance data, we recommend using these tools against a representative mobile device on a 4G connection:

- [Google Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) is an open-source, automated tool that evaluates the quality of web pages based on various criteria, including performance, accessibility, SEO, and progressive web app (PWA) best practices. It generates comprehensive reports highlighting improvement areas.

- [WebPageTest](https://www.webpagetest.org/) is a web performance tool providing diagnostics about how a page performs under a variety of conditions. WebPageTest is a freemium product with a generous free tier plan (300 runs per month). It's an advanced tool enabling developers to run deep-dive performance analysis.

- [Salesforce Page Optimizer](https://chromewebstore.google.com/detail/salesforce-page-optimizer/alkcnclapbnefkodhbkpifdkceldogka?pli=1) is a browser plugin that helps analyze and debug the performance of lightning applications.

After your storefront is deployed to production, continue to measure your site performance using Real User Monitoring (RUM). Consider using a third-party RUM tool for detailed measurements. Google Chrome automatically and anonymously collects performance data for all sites. If your site receives enough traffic in production, you can use [CrUX dashboard](https://developer.chrome.com/docs/crux/dashboard) to track your site's performance.

## CDN Caching Best Practices

Your CDN caching strategy greatly impacts your storefront performance.

By caching resources at the CDN level, you can significantly reduce load times for end users. CDNs store copies of static content closer to users, minimizing latency and speeding up access to data.

When you cache resources at the CDN level, data is served directly to the consumer from the CDN using HTTP/3 protocols. This approach increases server scalability by preventing requests from reaching the origin server.

All Salesforce resources are CDN cacheable, with Lightning Component caching [now on by default](https://developer.salesforce.com/docs/platform/lwc/guide/perf-cdn.html). Apex controller responses are also eligible for CDN caching via an annotation in the code. For more information, see the [section about Apex Controllers](#priority-3-apex-controllers).

Ensure resources from third-party origins have appropriate cache headers, whether they’re static (like .js files) or dynamic (like API results).

## Component Best Practices

LWR components are flexible and offer a wide range of choices. To use components in a way that optimizes performance, follow these best practices.

### Always Use Up-To-Date, Out-Of-The-Box Components

Before creating a custom component, check if a suitable out-of-the-box (OOTB) component is available and can meet your needs with CSS overrides. Built-in components available in the Experience Builder pallete are optimized for both client-side and server-side rendering and typically include the latest performance enhancements.

For existing sites, check your Experience Builder pages to ensure they don’t reference any component marked as "deprecated."

### Prefer Out-Of-The-Box APIs

Binding components to data can be done in various ways. However, to avoid unnecessary server requests and keep the data consistent on the page, prefer these APIs, listed in priority order.

#### Priority 1: Data Providers

Many pages and components use assigned data providers, which retrieve data in an optimized manner. We recommend that, where possible, your components use data from these providers using [LWR expressions](https://help.salesforce.com/s/articleView?id=commerce.comm_components_expressions.htm&type=5). Data providers are essential for accessing server-side data during server-side rendering (SSR).

#### Priority 2: Commerce Client APIs

If data providers aren't available or sufficient, use [client-side storefront APIs](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_display_lwc_apis.htm) provided by the Commerce Runtime. These APIs are optimized with proper caching at both the CDN and browser levels.

Client-side storefront APIs are extensible and support custom fields. For example, if you add a custom field to the `Product2` object, the custom field's value is included in the payload when accessing products.

To minimize unnecessary API calls, don't invoke Connect APIs directly through `fetch()` or `XmlHttpRequest`. Instead, exercise the underlying Connect APIs via the client-side storefront APIs.

**Note:** Data providers, the preferred way to access data, are built on top of the client-side storefront APIs and benefit from their optimizations and support for custom fields.

Here is an example accessing the ApplicationContext:

```
export default MyComponent extends LightningElement {
    @wire(AppContextAdapter)
      wireAppContext({ data, error, loaded }) {
        this.appContext = data;
    }


    myMethod() {
      if(this.appContext) {
           ...
      }
    }
}
```

#### Priority 3: Apex Controllers

If data providers and Commerce Client APIs aren’t available or sufficient, create custom Experience APIs (Backend For Frontend - BFF) using Apex controllers. Optimize these APIs for the pages where they’re used and minimize the number of APEX calls. It's also very important to make the API result cacheable when appropriate.

- Tailor and optimize your custom APIs for the pages where they’re used.
- Make less than three Apex calls. Aggregate (batch) the data into a single call when they’re related.
- Make the API result cacheable for both the CDN and the browser by annotating the Apex method with `@AuraEnabled(cacheable=true,scope='global')`.
- If CDN cacheable isn’t appropriate (for example, the call executes in the user context), enable browser caching by annotating the Apex method with `@AuraEnabled(cacheable=true)`.
- Prefer using [Platform Cache](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_cache_namespace_overview.htm) over accessing the database directly. Platform Cache is faster than querying the database and scales better when you [follow Platform Cache best practices](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_platform_cache_best_practices.htm).
- Minimize the number of SOQL requests. Batch all SOQL requests if possible.

#### APIs to Avoid

Some Salesforce APIs are designed to support B2B and transactional applications:

- **UI APIs:** These are designed for transactional applications and their results aren’t cached, leading to SOQL requests on the server.
- **Access to permissions:** Salesforce provides a convenient way to check permissions with perm lookup, through `@salesforce/userPermission`. See [@saleforce/userPermission](https://developer.salesforce.com/docs/platform/lwc/guide/reference-salesforce-modules.html#salesforceuserpermission) and [@salesforce/customPermission](https://developer.salesforce.com/docs/platform/lwc/guide/reference-salesforce-modules.html#salesforcecustompermission). Avoid checking permissions on the client. If necessary, consolidate them in a single Apex call and don't block page rendering based on permissions.

#### Other API Pitfalls

- Avoid the [n+1 query problem](https://stackoverflow.com/a/97253), where requests are sequentially dependent on each other. This problem often occurs when a list component retrieves a list of records and each list item component subsequently fetches additional data for each record. Instead, strive to parallelize execution and aggregate data retrieval as high as possible in your custom component tree.

- Avoid redundant data retrieval. Use one service call to get the necessary data and avoid having multiple service calls returning the same data. This is often seen in custom Apex controllers and is a bad practice.

- By default, the checkout process is designed to handle each step in sequence. Concurrent calls or changes to checkout entities, including [WebCart](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcart.htm), within the same checkout session are not supported.

## Image and Resource Optimization Best Practices

Effective image and resource optimization can significantly enhance the performance of your site.

### Optimize Image Delivery

A common mistake is downloading and rendering oversized images, such as a 2-MB image displayed as a vignette. Make the actual size of the image, in bytes, correspond to the surface area it occupies on the screen.

The Commerce platform provides the capability to dynamically resize images based on how they’re displayed on the screen and to return them in an optimized file format (like WebP and AVIF). To take advantage of this capability, make sure that:

- The image is displayed using an out-of-the-box (OOTB) component (preferred) or, for custom components, the image is displayed using `experience/picture` URLs. These components use the browser's responsive image capability to query images via an image optimization service.
- If you can't use these components, you can programmatically compose the proper URL with resizing capabilities using utilities built for `experience/picture` (for example, `createImageDataMap`).

We recommend uploading your images to Salesforce CMS to optimize their delivery. If you must host your own images, ensure proper CDN and browser caching is achieved with `cache-control` headers.

### Minimize the Number of Resources Required for a Page

Every resource -- image, Javascript, CSS, web font, AP Apex call -- takes time to download and hurts the overall page performance. For optimal site performance:

- Remove references to unused resources.
- Minimize how many resources are loaded and reduce the size of each resource.

## Network Optimization Best Practices

Optimizing network performance is crucial for ensuring fast load times and a smooth user experience. Follow these best practices to minimize latency and improve the efficiency of your network requests.

### Limit the Number of Origins

Reducing the number of origins from which assets are loaded can significantly improve your site's performance. Follow these guidelines to streamline asset hosting and reduce latency.

- Host all assets with Salesforce (preferred).
- If that's not possible, host them on a single origin that supports CDN and browser caching with proper `cache-control` headers.
- If the assets hosted on a third-party origin are critical for the page load, adding a `<link rel=“preconnect”>` ([mdn](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preconnect)) to the `<head>` markup speeds up the initial HTTP connection time.

### Minimize the Number of Third-Party Scripts and IFrames

Including third-party scripts and IFrames can introduce performance bottlenecks and security risks. It's crucial to limit their use and optimize their loading to ensure your site remains fast and secure.

- Third-party scripts and IFrames can introduce performance bottlenecks and security risks. Only include third-party content that’s essential for the functionality of your site.
- Defer loading of non-essential third-party scripts until after the main content has loaded. This can be achieved using the `async` attribute on script tags.
- Regularly audit your third-party scripts and IFrames to ensure they’re still necessary and aren’t introducing unnecessary delays or vulnerabilities.
- Consider using alternatives to IFrames, such as embedding content directly into the page, to avoid the additional overhead and potential security issues they can cause.

By adhering to these best practices, you can optimize the network performance of your site, ensuring faster load times and a better user experience.

## Configuration Best Practices

Performance can be impacted by sub-optimal configurations across data and settings. We recommend reviewing you data and removing duplicate or inactive data, such as inactive or unused promotions.

We also recommend that you review configuration tradeoffs and enable settings that improve performance. For more information, see these topics.

- [Faster Add to Cart](https://help.salesforce.com/s/articleView?id=commerce.comm_faster_add_to_cart.htm&type=5)
- [Reduce Entitlement Checks](https://help.salesforce.com/s/articleView?language=en_US&id=commerce.comm_search_skip_entitlement_check.htm&type=5)
- [Displayable Fields](https://help.salesforce.com/s/articleView?id=commerce.comm_displayable_fields_top.htm&type=5)
- [Secure Browser Caching](https://developer.salesforce.com/docs/platform/lwc/guide/perf-secure-browser-caching.html)
