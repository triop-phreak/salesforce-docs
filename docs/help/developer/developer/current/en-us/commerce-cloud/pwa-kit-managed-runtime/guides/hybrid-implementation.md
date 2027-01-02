---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8215e7890436e28ae6f6001e542f13c2c7db05a1f9a95fdfa1e9b1df25e138ef
title: Use Composable Storefront in a Hybrid Implementation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/hybrid-implementation.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-implementation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2faf5e479331662344aba2fca055bde996d67349eaf6c3eed218e2fa124b86a
products:
  - B2C Commerce
---
# Use Composable Storefront in a Hybrid Implementation

A hybrid storefront allows the combination of traditional storefronts built on Salesforce B2C Commerce with decoupled, headless Composable Storefront sites. B2C Commerce supports hybrid storefront implementations so that you can execute on your headless strategy with reduced cost and faster time to market.

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


## Hybrid Authentication

Starting with B2C Commerce version 25.3, [Hybrid Authentication](https://developer.salesforce.com/docs/commerce/commerce-api/guides/hybrid-authentication.md) replaces Plugin SLAS. Hybrid Auth is a standalone solution for implementations that need both SFRA/SiteGenesis authorization and Shopper Login and API Access Service (SLAS) authorization. This means you need both a `dwsid` (SFRA/SiteGenesis) and a JSON Web Token (SLAS), and these tokens must be kept in sync. Hybrid Auth is an improvement over the Plugin SLAS approach, offering enhanced performance and stability of hybrid storefronts by moving the feature directly into the B2C Commerce platform.

Hybrid storefronts that use Plugin SLAS will continue to work, but we highly encourage adopting Hybrid Auth.

For complete implementation details, see [Hybrid Authentication](https://developer.salesforce.com/docs/commerce/commerce-api/guides/hybrid-authentication.md).

### Hybrid Authentication Benefits

#### Platform-Native Data Synchronization

Launch faster with out-of-the-box authentication, ensuring automatic data synchronization between SFRA and Composable Storefront pages. You no longer need Plugin_SLAS!

#### Seamless Shopper Experience

Shoppers can navigate across your hybrid site with no disruption or loss of data. Synchronization is expanded to include Shopper Context session attributes and support for consistent analytics.

#### Full Support for All Templates

Whether you are using SiteGenesis or SFRA, we have you covered with a fully supported and productized solution to ease your path to Composable Storefront success.

### Supported Configurations

B2C Commerce version 25.6 Hybrid Auth support includes:

- SLAS public and private clients
- SFRA and SiteGenesis templates
- PWA Kit v3.10.0 or later
  - More specifically, `@salesforce/commerce-sdk-react`: v3.3.0, which comes packaged with PWA Kit v3.10.0
- Third-party IDP login with SLAS:
  - Configure third-party IDP logins using SLAS, not Business Manager.
  - Perform all third-party IDP interactions using SLAS.
  - SFRA third-party IDP logins are only supported when using SLAS.

## Hybrid Storefront Considerations

### Cost to Maintain

Decide on the goals, scope, and timeline for your hybrid (phased headless) rollout. Keep in mind that the longer your site is in hybrid mode, the more time you have to spend on the operating complexity involved. Set a due date for transitioning to a 100% Composable site.

### Performance Optimization

A principal benefit of a single page application (SPA) like PWA Kit is that the app bundle is sent to the client and subsequent page requests can often be served without server requests. For this reason, we highly recommend having more than 1 page on PWA Kit to gain performance and shopper UX efficiencies, for example: instead of just your homepage - migrate your homepage and next 1-2 most common journey steps (homepage & search; homepage & our brand). Use the analytics tools at your disposal to chart these common customer journey paths through your site.

## Next Steps

- For hybrid implementation details that apply to Hybrid Authentication, see [Configure a Hybrid Storefront with Hybrid Auth](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-auth.md).
- For working with SCAPI in a hybrid implementation, see [Hybrid Guidance](https://developer.salesforce.com/docs/commerce/commerce-api/guide/hybrid-storefront-baskets.html).
- For hybrid implementation details that apply to Plugin SLAS, see [Configure a Hybrid Storefront with Plugin SLAS](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/phased-headless-rollouts.md).
