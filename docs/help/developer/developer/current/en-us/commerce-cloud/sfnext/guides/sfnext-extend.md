---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62ed85efae07b56059590a636f5b7c39a2c7d2af69cfaca83833e79f7a3adfa5
title: Extend Storefront Next with Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-extend.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-extend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cc675f77443eb5062be054759e26fb31df979dfd22e3a6ffecb1c98e1e25d7c
products:
  - B2C Commerce
---
# Extend Storefront Next with Features

Enable built-in extensions to add more features to your storefront with the Storefront Next extension framework. You can also build custom extensions to reuse across multiple storefronts or distribute to multiple customers. Independent Software Vendors (ISVs) build extensions that customers install in their storefronts. Implementers apply extensions to multiple customers.

**tip:** - If you plan to use a customization only once, customize your storefront code instead of building an extension.
- To build a Commerce App, see [Commerce Apps Overview](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-apps-overview.html) in the _Commerce Apps ISV Developer Guide_.

All extensions are defined in `/src/extensions/config.json` in the retail app.

## Enable Built-In Extensions

The built-in extensions that are available and enabled by default for your storefront include:

- Store Locator: Enables a shopper to find a store based on a given location.
- Buy Online Pickup In Store: Enables a shopper to order online and pick up their order at a physical store. Requires the Store Locator extension to be installed.
- Multiship: Enables shoppers to ship items to multiple different addresses in a single order.
- (Demo) Buy Now Pay Later: Renders an inline installment message and a payment-schedule modal on the PDP. Ships with mock fixtures; replace the bodies of the API functions to integrate a real provider, such as PayPal, Klarna, and Affirm.
- (Demo) Customer Preferences: Enables shoppers to manage interests and shopping preferences from their account page.
- (Demo) Ratings & Reviews: Renders customer reviews on the Product Detail Page (PDP), the rating summary on the cart-item modal, and the per-line rate-and-review CTA on order detail. Includes prototyped fixtures. Replace the bodies of the API functions to integrate a real provider, such as Bazaarvoice, PowerReviews, Yotpo, and Trustpilot.
- (Demo) Product Content: Renders three PDP surfaces backed by editorial or CMS-style content. The PDF surfaces include a returns and warranty card with a 'View Policies' modal, an 'Ask assistant' FAQ, and the merchant-customizable collapsible sections (Materials, Usage Instructions, Care Instructions, and Specifications). Includes prototyped fixtures. Replace the bodies of the API functions to integrate a real CMS, PIM, or Page Designer-backed content service.
- (Demo) Shipping & Delivery: Renders estimated delivery information on the PDP and provides a zip-code shipping estimator for the Buy Online Pickup In Store delivery flow. Includes prototyped fixtures. Replace the API function bodies to integrate a real shipping provider.

**note:** All the demo extensions aren't connected to data sources. Modify these extensions to connect them to third-party services.

When you create a storefront with the `pnpm dlx @salesforce/storefront-next-dev create-storefront` command, choose which extensions to enable and disable. To enable an extension after the storefront is created, use the `pnpm dlx @salesforce/storefront-next-dev extensions install` command. To disable an extension, use the `pnpm sfnext extensions remove` command. For a command reference, see [Command-Line Interface (CLI) Reference](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-cli.md).

## Build a Custom Extension

Build a custom extension to add more features or reusable components to your storefront. For example, add UI widgets, backend integrations, or business logic add-ons. To build an extension, follow the instructions in [Extensions Directory](https://github.com/SalesforceCommerceCloud/storefront-next-template/tree/main/src/extensions). This file is at `/src/extensions/README.md` in your local retail app folder.
