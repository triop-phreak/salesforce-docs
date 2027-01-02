---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4ee43e4794e737a363c72c38905c450d69b96e7ace6887b1fd50068e3d103ec
title: Composable Storefront Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/getting-started.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/getting-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a860e737ed3597c618446e89c4adaf03880b6a12472cf772b009edbd152e69be
products:
  - B2C Commerce
---
**important:** [PWA Kit v3.0.0](https://github.com/SalesforceCommerceCloud/pwa-kit/releases/tag/v3.0.0) and later are available with [template extensibility](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/template-extensibility.md). To upgrade, see [Upgrade to v3](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/upgrade-to-v3.md).

# Composable Storefront Overview

The Composable Storefront solution for B2C Commerce is based on two key technologies: the Progressive Web App Kit (PWA Kit) for creating your storefront and Managed Runtime for hosting it.

Like all composable, API-driven technologies, PWA Kit and Managed Runtime can be combined with other ecommerce technologies from Salesforce or other vendors. With Composable Storefront, you can architect a technology stack that meets your exact needs and can scale with your business.

For a summary of the developer workflow, see [Get Started with Composable Storefront](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pwa-developer-workflow.md).

## PWA Kit

The PWA Kit is a framework for creating storefronts in JavaScript (or TypeScript) using the React platform, which has become a fixture of modern web development.

With the PWA Kit framework you get:

- Project templates, including the Retail React App. The Retail React App is a customizable storefront that implements core ecommerce flows from home page to checkout.
- A rendering system that works on both the server side and client side—and handles [hydration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/%3Chttps://en.wikipedia.org/wiki/Hydration_(web_development)>) (the process of transferring rendering from server to client).
- A routing system that allows you to inject data from the Commerce API into your components.
- Utility functions and scripts for automating routine development tasks.
- Integration with the [B2C Commerce API](https://developer.salesforce.com/docs/commerce/commerce-api/guide) and [Open Commerce API](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/get-started-with-ocapi.html) (OCAPI).

**important:** Security patches are provided for 24 months after the general availability of each major version of the framework (1.0, 2.0, and so on).

### What’s a Progressive Web App?

A progressive web app (PWA) is a website whose user experience includes features that we normally associate with mobile apps, including fast load times, smooth rendering, and seamless transitions.

The reason they’re called “progressive” is that these features are added one-at-a-time (or _progressively_), based on what the user’s device and browser can support.

## Managed Runtime

Managed Runtime provides the infrastructure to deploy, host, and monitor your PWA Kit storefront on a public cloud platform. With Managed Runtime, you can focus on developing your storefront instead of managing servers.

Managed Runtime follows the [Twelve-factor App methodology](https://12factor.net/). Your storefront is powered by a single codebase that is built statelessly and can be deployed on the most efficient and low-cost computing infrastructure available. Each deployment completely replaces the previous deployment and is reconfigured from scratch.

And most importantly, Managed Runtime offers the same enterprise-grade security and 99.99% historical uptime as all Salesforce technologies.

For more detailed information, see the [Managed Runtime Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/mrt-overview.md).

## Mobify Branding

The Composable Storefront tools occasionally make reference to Mobify, which was the name of the company that originally developed these technologies. Mobify was acquired by Salesforce in 2020.

## Open-Source Technology

We welcome contributions to PWA Kit from the open-source community! To learn more about the contribution process, see [Contributing to PWA Kit](https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/CONTRIBUTING.md).

If you like PWA Kit, consider starring the [GitHub Repo](https://github.com/SalesforceCommerceCloud/pwa-kit/). It helps others discover PWA Kit!

## Next Steps

Now that you’re familiar with the basics of PWA Kit and Managed Runtime, explore these hands-on guides:

1. [Quick Start](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/quick-start.md)
2. [Deploy Your Code](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pushing-and-deploying-bundles.md)

## See Also

- [Composable Storefront Release Notes](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/about-pwa-kit-managed-runtime/about.html)
- [Video: Use the PWA Kit to Create a New Project | Configure PWA Kit](https://www.youtube.com/watch?v=SsTBreklZ6s)
- [Video: Configure a Composable Storefront with the PWA Kit | Configure PWA Kit](https://www.youtube.com/watch?v=IUtMy_tfp38)
- [Video: How to Use the Managed Runtime Admin Tool | Configure PWA Kit](https://www.youtube.com/watch?v=zxE1SD3FuzM)
