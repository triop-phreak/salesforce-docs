---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29fd26e65a349ff926ece8d187ebe8ff555eb40ee18d9e60e31636a1b05a1237
title: Pre-Build and Go-Live Best Practices Checklist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/pwa-best-practices.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pwa-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3798deaa59220ad9463b364d624c2b95291eef0f97f8a1097993cfb8c9b22ad1
products:
  - B2C Commerce
---
# Pre-Build and Go-Live Best Practices Checklist

Welcome to the start of your Composable Storefront journey! This checklist summarizes key points that can have a major impact on your project timeline. By focusing on these four best practices, you'll be better equipped to navigate the complexities of building, launching, and monitoring a successful Progressive Web App (PWA) Kit site and avoid common pitfalls. Use this checklist to plan for a smooth and successful deployment!

**note:** Unless otherwise stated, all of the points in this checklist apply to sites that are either built 100% on Composable Storefront or [phased headless rollouts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/phased-headless-rollouts.html).

## 1. Know the Scope of Your Customization Needs

You're in the driver's seat when it comes to customization. Understand the scope of the customization required to meet your business needs. Just remember, a highly customized site requires more effort, as described in these examples.

- Familiarize yourself with the design and functionality available in our [Retail React App](https://pwa-kit.mobify-storefront.com/). You need to build any functionality that isn’t available in the Retail React App.
- Use existing React components as much as possible. PWA Kit uses React, so you have access to the React ecosystem of components. If you’re doing something custom, see if there’s a Chakra component for it. If there isn’t, look for an open source version. If there isn't an open source version, build the component yourself.
- Verify that our APIs support your required custom functionality and return the data that you need. If our APIs don’t, you can:
  - Create a custom API to return the data; or
  - Extend the API response using a hook
- Confirm that your site’s cartridges and integrations work with a headless implementation. To use them in a PWA Kit site, you can expose their functionality using custom APIs or hooks.

### Resources

- [Skills for Success](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/skills-for-success.md)
- [Get Started with B2C Commerce API](https://developer.salesforce.com/docs/commerce/commerce-api/guide)
- [Custom APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/custom-apis.html)
- [Customization with Hooks](https://developer.salesforce.com/docs/commerce/commerce-api/guide/extensibility_via_hooks.html)
- [B2C Developer Documentation Resources](https://salesforcecommercecloud.github.io/b2c-dev-doc/)

## 2. Make Architecture Decisions

Lay a solid foundation for a stable and scalable site by following these steps.

- Decide how many production Managed Runtime (MRT) environments you’ll have. Having more environments gives you more control. But the more environments you have, the more operationally complicated it is to manage them all. For example, if you have five brands that are all served from the same MRT environment, you always need to update them together. Having fewer environments means less operational overhead. See [Managed Runtime Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/mrt-overview.html).
- Decide whether to use our embedded content delivery network (eCDN) or a third-party CDN. See [Decide which CDN to Use](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/decide-on-cdn.md). If you decide to use a third-party CDN, see your vendor’s documentation for details.
- To optimize site performance, factor in recommended practices and rate limits when you make API calls. See the [Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/using-the-managed-runtime-api.md#considerations) for using the Managed Runtime API.
- Decide on your URL strategy. Most customers choose to keep their existing URLs. Make a plan to redirect any of your current URLs that won’t exist on your new site. Sign up for Google Search Console tools or other ranking tools to monitor the effect of your rollout on your SEO ranking. See [Routing](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/routing.html).
- Decide on the goals, scope, and timeline for your hybrid (phased headless) rollout. Keep in mind that the longer your site is in hybrid mode, the more time you have to spend on the operating complexity involved. Set a due date for transitioning to a 100% Composable site. See [Phased Headless Rollouts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/phased-headless-rollouts.html).

## 3. Implement Performance Best Practices and Continuous Integration

Apply these techniques to optimize your site's efficiency and user experience.

- Implement performance best practices to optimize your site's efficiency. Manage third-party scripts, optimize web fonts, serve responsive images, perform client-side hydration, and cache data with Managed Runtime. Monitor performance metrics of your site for real-world user experience as well as lab tests. Learn about Core Web Vitals metrics that measure real-world user experience for three key aspects of the page: loading performance, interactivity, and visual stability. For overall performance guidance, see, [Performance Guide for Composable Storefronts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/perf-guide.md).
- Review the server-side rendering of entry pages (homepage, category listing pages, product listing pages, and product detail pages) by appending the `?__server_only` parameter to your URLs. Confirm that your server-rendered pages have enough data for crawlers and that the layout shift between server and client is small (ideally non-existent). This can help to improve your SEO ranking, confirm that your entry pages can load quickly on mobile devices, and improve shopper experience.
- Set up performance testing using [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci). Start performance testing mid-way through your implementation. This allows you to identify and correct any performance regressions (compared to your current site) long before your PWA Kit site launch.
- Set up continuous [code deployment](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pushing-and-deploying-bundles.html) to a non-production MRT environment. From early on in your development work, start testing your code deployed to MRT to confirm that your site functionality works as expected. That way you can avoid costly rework later. See [Automation Users](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/using-the-managed-runtime-api.html#automation-users-).

## 4. Use Observability Tools

Plan to use any of these tools to consistently monitor your site performance. Also verify that the data generated by these tools is correct based on your expected results.

- With [Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/debugging.html#debug-using-log-center), you can review errors and metrics. Set up [notifications](https://help.salesforce.com/s/articleView?id=cc.b2c_save_a_search_rule.htm&type=5) so you can find out when your storefront is functioning abnormally and investigate.
- Use [Active Data](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/active-data.html) to monitor your site’s metrics. This can help you analyze shopper behavior so you can enhance the shopper experience and optimize product offerings to drive sales growth.
- [B2C Commerce Reports & Dashboards](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/reports-and-dashboards.md) provide data that you can use to identify trends over time and to make smarter business decisions based on your B2C Commerce data.

## Next Steps

Review the rest of the recommended developer workflow for building a site on Composable Storefront. See [Get Started with Composable Storefront](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pwa-developer-workflow.html).

## See Also

- [Performance Guide for Composable Storefronts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/perf-guide.md)
- [Track Performance with \_\_server_timing](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/debugging.md#__server_timing)
- [Monitor Your PWA Kit Site](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/monitor-site.md)
- [Shopper API Performance and Best Practices](https://developer.salesforce.com/docs/commerce/commerce-api/guide/performance.html)
- [Troubleshoot Request Timeouts](https://developer.salesforce.com/docs/commerce/commerce-api/guide/timeout-troubleshoot.html)
