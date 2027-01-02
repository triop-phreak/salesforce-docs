---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ea622cb9a5075c9bb05eb9eb8aa7d1fe7f5490e687baeaf5365b1ebc802b978
title: Monitor the Performance of Storefront Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-perf-tools.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-perf-tools.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ab7d1adf15740dab2387481f02a99fc2f9a7fe2ff915538f1ca9f02c6769cf5
products:
  - B2C Commerce
---
# Monitor the Performance of Storefront Next

Monitor the performance of Storefront Next at different stages of the app lifecycle, including in-house lab test performance and real-world usage. Create a performance benchmark to use as a future comparison basis.

## Lab Data vs. Field (Real-World) Data

Collect lab data when you develop the app, and field (real-world) data after the app is deployed.

- Lab data is collected from performance tests in a controlled environment. During app development, run performance tests and collect lab data to make sure the app's performance meets performance benchmarks before it's released to customers. For performance tools to use, see [Performance Tools](#performance-tools).
- Field data captures real-world user experiences. After the app is released to production, collect field data, or Real User Monitoring (RUM), from active user sessions, to understand how your app performs in production. For more information, see [Real User Monitoring](#real-user-monitoring).

## Real User Monitoring

To understand real user experience and measure field data, enable RUM data collection using third-party monitoring tools like Datadog, Akamai, or CrUX. With these tools, gain insights into your site's performance, including [Core Web Vitals](#what-are-core-web-vitals).

### Datadog

Datadog provides an SDK that runs in the user's browser after a storefront page loads, collecting data client-side and sending it to Datadog. Datadog RUM injects a lightweight JavaScript SDK (`@datadog/browser-rum`) into your storefront. After it's initialized with your Datadog Application ID and Client Token, the SDK runs in the user's browser and automatically captures performance metrics, user interactions, and resource timings. The SDK then sends that data directly to Datadog's intake servers.

For more information about setting up the Datadog SDK, see [RUM Browser Monitoring](https://docs.datadoghq.com/real_user_monitoring/application_monitoring/browser/) in Datadog Docs.

### Akamai

Akamai mPulse injects a JavaScript library, called Boomerang, into your storefront pages to collect RUM data. If your storefront is already behind Akamai's content delivery network (CDN), this injection can happen automatically at the edge, meaning no code changes are required on the storefront itself. After it loads in the user's browser, Boomerang captures Core Web Vitals, page load timings, and user interactions, then sends the data back to Akamai's mPulse platform for analysis. If your storefront doesn't use Akamai's CDN, add the Boomerang script manually via a script tag or npm package.

For more information about setting up Akamai's mPulse, see [Welcome to mPulse](https://techdocs.akamai.com/mpulse/docs).

### CrUX

CrUX is a public dataset from Google that provides real-world metrics from actual Chrome users and serves as the official source for Google's Web Vitals program. CrUX data includes Chrome web browsers only and doesn't include iOS devices. CrUX data is a 28-day rolling average, meaning performance improvements take time to reflect. CrUX evaluates site performance based on the 75th percentile, requiring 75% of pageviews to meet the "Good" mark for a given metric. It primarily focuses on hard navigations (initial page loads), not soft navigations within Single-Page Applications (SPAs). See [Overview of CrUX](https://developer.chrome.com/docs/crux) in the Google Chrome documentation.

Google uses field data from CrUX for page experience ranking, not lab-based Lighthouse scores. The ultimate goal is to ensure at least 75% of real users pass Core Web Vitals thresholds.

**note:** Users must meet certain criteria to have their experiences aggregated in the CrUX dataset. To learn more, see [User](https://developer.chrome.com/docs/crux/methodology#user-eligibility) in [CrUX methodology](https://developer.chrome.com/docs/crux/methodology) in the Chrome for Developers documentation.

## What Are Core Web Vitals?

Core Web Vitals is a set of metrics that measure real-world user experience for three key aspects of the page: loading performance, interactivity, and visual stability.

- **Largest Contentful Paint (LCP):** Measures how long it takes for the largest image or text block to appear. The goal is 2.5 seconds or less. See [Largest Contentful Paint](https://web.dev/articles/lcp).
- **Interaction to Next Paint (INP):** Measures page responsiveness to user input. The goal is 200 milliseconds or less. See [Interaction to Next Paint (INP)](https://web.dev/articles/inp).
- **Cumulative Layout Shift (CLS):** Measures unexpected content shifts during loading. The goal is 0.1 or less. See [Cumulative Layout Shift](https://web.dev/articles/cls).

**See Also**

- [Understanding Core Web Vitals and Google search results](https://developers.google.com/search/docs/appearance/core-web-vitals)

## Benchmarking and Regression Detection

During app development, perform initial performance testing to create a benchmark that you can compare future performance test results against.

To set up a performance test that simulates your customers' experience, know your customers' setup and choose settings that represent your average customer. Define performance goals, for example, [LCP](#what-are-core-web-vitals) < 2.5 seconds, and track them throughout app development. If future test results show slower performance, your app has regressed. Investigate which change introduced the regression.

Use continuous integration practices to catch and fix regressions early before release. With continuous integration, code changes get merged frequently to a shared source code repository, triggering automated builds and tests. Add these tools to your development workflow, such as [Google Chrome Lighthouse](https://github.com/GoogleChrome/lighthouse-ci) or [WebPageTest](https://www.webpagetest.org/).

## Performance Tools

Use these commonly used tools to measure the performance of your app.

- **(Recommended)** If your B2C organization is enrolled in the Developer Workspace Beta, view Core Web Vitals and other metrics in Business Manager in the storefront's Monitoring page. Go to **Administrations > Sites > Storefronts > _Your Storefront_ > Monitoring**. For an environment that's marked as production, analyze Core Web Vital metrics and identify any bottlenecks and opportunities to improve the storefront performance. Add a zone and hostname to be able to view performance metrics. See [Monitor Storefront Performance](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-developer-workspace.md#monitor-storefront-performance).
- **(Recommended)** [WebPageTest](http://webpagetest.org/). A web performance testing tool with AI-powered analytics, dashboards, and real user monitoring (RUM).
- [Google Lighthouse](https://developers.google.com/web/tools/lighthouse): Open-source, automated tool to help you improve the quality of web pages. It has audits for performance, accessibility, SEO, and more. To run Lighthouse during continuous integration (CI) and continuous delivery (CD) with the CLI, first run a production build with `pnpm build` and then run Lighthouse with `pnpm lighthouse:ci`. Running this command can help warn or block builds if a quality threshold isn't met.
- [PageSpeed Insights](https://developers.google.com/speed/pagespeed/insights/): Reports on the user experience of a page on both mobile and desktop devices, and provides suggestions on how that page can be improved.
- Browser developer tools. For example, for Chrome dev tools, see [Coverage: Find unused JavaScript and CSS](https://developer.chrome.com/docs/devtools/coverage) and [Performance panel: Analyze your website's performance](https://developer.chrome.com/docs/devtools/performance/overview).
- [Chrome User Experience Report (CrUX)](https://developer.chrome.com/docs/crux/): Publicly available performance data per user in Chrome.

## Debugging Tips and Metrics

To effectively audit and monitor performance, use these metrics and debugging tips.

### Performance Metrics

- Core Web Vitals
  - Largest Contentful Paint (LCP)
  - Interaction to Next Paint (INP)
  - Cumulative Layout Shift (CLS)
- Time to First Byte (TTFB)
- Total Blocking Time (TBT)
- CDN cache hit ratio

For a description of performance metrics, see [What Are Core Web Vitals?](#what-are-core-web-vitals) and [Time to First Byte (TTFB)](https://web.dev/articles/ttfb). To learn more about TBT, see [Total Blocking Time (TBT)](https://web.dev/articles/tbt) in [web.dev](https://web.dev/).

### B2C Commerce Metrics Dashboard for Managed Runtime (MRT)

Use the [Metrics Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_dashboard.htm&type=5) in your B2C Commerce instance to monitor MRT metrics collected while the app is running. For example, monitor the Request Time and Cache Hits (Ratio) metric.

To access the Metrics Dashboard, in App Launcher ![App launcher](https://developer.salesforce.com/docs/media/shared/appLauncher.png '{"class": "image-icon-sm"}'), select **Log Center**, and then click **Metrics**.
