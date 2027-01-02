---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e506af0db637a211206177eb26e084c068e73e61447e8a475ab2c8380bf485c
title: Build Modern and Scalable Storefronts with Storefront Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-get-started.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 343e4219c6695c01181e939394885b9e52e75d5793124c36d0706e5cad6bf82a
products:
  - B2C Commerce
---
# Build Modern and Scalable Storefronts with Storefront Next

Storefront Next delivers a performant, reliable, and personalized storefront experience by using modern web technologies, such as React 19 and Tailwind CSS.

Storefront Next uses React Router 7 framework mode, which renders pages on the server for initial page loads and reduces client-heavy processing in the browser. This server-driven processing boosts storefront shopping experience and client performance. With server-side personalization and user state management via cookies, Storefront Next delivers tailored content and data without sacrificing performance. Storefront Next uses Tailwind and shadcn/ui for CSS styling, which results in smaller storefront bundles and improved Core Web Vitals.

Storefront Next provides these benefits.

- High-performance server rendering: Optimizes for Core Web Vitals through streaming server-side rendering (SSR) and intelligent hydration.
- Personalization-first: Delivers tailored content and data without sacrificing performance.
- AI-ready: Provides AI-assisted development with the [Agentic B2C Developer Toolkit](https://developer.salesforce.com/docs/commerce/b2c-commerce/guides/b2c-developer-tooling.md) and AI-assisted shopping with Shopper Agent.
- Unified workflows: Bridges the gap between Page Designer for business users and pro-code routes for developers.
- Storybook integration: Accelerates development and enhances component quality through the Storybook component library and automated testing.

In this section:

## 1. Get Started

Learn about the architecture and core concepts that power Storefront Next, and review browser compatibility requirements to ensure your storefront works across different platforms. Get up and running with Storefront Next by creating a new storefront or connecting an existing one to B2C Commerce.

- [Get Started](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-get-started-section.md)

## 2. Customize and Build the Storefront

Customize your storefront and build the main shopping flows. Manage shopper identity, control access to your storefront environments, and deliver content and merchandise.

- [Customize Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-customize-sf.md)
- [Build the Shopping Experience](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-build-shopping-section.md)
- [Manage Shopper Identity](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-shopper-identity-section.md)
- [Present Content and Merchandise](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-present-content-section.md)
- [Secure Your Storefront](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-secure-storefront-section.md)
- [CLI Reference](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-cli.md)

## 3. Deploy, Test, and Monitor Storefront Next

Managed Runtime provides the cloud infrastructure to deploy, host, and monitor Storefront Next.

- [Deploy and Manage Storefront Next on Managed Runtime](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-section.md)
- [Preview, Test, and Debug Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-test-debug-section.md)
- [Optimize the Performance of Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-perf-section.md)
- [Integrate Storefront Next with Analytics and Data Platforms](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-data-analytics-section.md)

## 4. Use Storefront Next in a Hybrid Implementation

To run Storefront Next alongside your existing SFRA or SiteGenesis storefront, use Hybrid Auth. This section covers hybrid storefront setup, routing configuration, and login and registration support for hybrid deployments.

- [Use Storefront Next in a Hybrid Implementation](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-hybrid.md)

## 5. Go Live

When your storefront is ready for staging or production, launch it to make it accessible from a public web address. Configure routing rules in Business Manager for vanity or custom domains to direct traffic to the right environment.

- [Launch Your Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-launch-storefront.md)
- [Configure Routing Rules in Business Manager](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-routing-bm.md)

## 6. Storefront Next Migration Reference

To help with migrating your storefront to Storefront Next, use a migration tool. If you have a PWA Kit-based storefront, learn about the differences in the technologies and architecture used in PWA Kit and Storefront Next.

- Storefront Next Migration Tool for SiteGenesis, SFRA, and PWA Kit: [Migrate Your Storefront to Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-migration-tool.md)
- PWA Kit to Storefront Next migration reference: [Migrate from PWA Kit to Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-pwa-overview.md)
