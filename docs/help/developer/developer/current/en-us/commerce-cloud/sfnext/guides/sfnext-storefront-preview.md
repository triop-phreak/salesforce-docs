---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28121c9c0463ace7bff56688b11fcf0501091e2c4b564ba0f59fdb337601987e
title: Preview Your Storefront in Business Manager with Shopper Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-storefront-preview.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-storefront-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a0b807510b7372a84fb5c5c9be94a6e0db22ecaf7f5635ed804179a5e31dae3
products:
  - B2C Commerce
---
# Preview Your Storefront in Business Manager with Shopper Context

Preview your storefront to verify how it looks based on shopper context including customer groups, date and time, source code triggers, and qualifiers. Use it to test changes to products, pricing, and marketing strategies in a staging environment before deploying to production so that your site displays correctly for specific scenarios like upcoming sales or seasonal campaigns.

## Prerequisites

- Storefront Preview requires Storefront Next v1.3.1 or later. See [storefront-next-template](https://github.com/SalesforceCommerceCloud/storefront-next-template) GitHub repository.
- Create a storefront in Business Manager. See [Quick Start: Create Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-quick-start-choice.md). For existing storefronts created outside of Business Manager via the CLI or the MRT API, link them to Business Manager. See [Link an Existing Storefront to B2C Commerce](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-link-storefront.md).
- Make sure that shopper context is enabled. For storefronts created in Business Manager, shopper context is enabled. For other storefronts, enable shopper context. In Business Manager, select **Administration > Global Preferences > Feature Switches**, and select **Enable Shopper Context**. For more information, see [Shopper Context](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-shopper-context.md).
- Enable shopper context qualifiers in the [Shopper Context API](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-context?meta=type%3AShopperContext): `effectiveDateTime`, `customerGroupIds`, `clientIp`, and `geoLocation` qualifiers. See [Qualifier Support](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-shopper-context.md#qualifier-support) in the Shopper Context documentation.
- Set up your site based on the functionality you want to validate in Storefront Preview. Examples:
  - Set up [custom qualifiers](https://help.salesforce.com/s/articleView?id=cc.b2c_using_session_custom_attributes.htm&type=5) and [customer group IDs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_customer_group.htm&type=5) using customer groups in Business Manager to apply rules for personalized pricing, products, or promotions.
  - To see a personalized shopper experience, set up source code that calls the [Shopper Context endpoints](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api.html). This is required because Storefront Preview uses context information for personalization.
  - Set up the pricing that you want to offer on a particular date. That way your specified pricing appears when you select that date in Storefront Preview. See [Personalized Promotions, Shipping, and Payment Methods](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api-personalized.html).

## Considerations

- Data and experiences shown in Storefront Preview don't necessarily reflect the shopper experience. Shopper personalization uses the shopper context integration in Storefront Next, which wraps the Shopper Context API. Learn more about [Shopper Context](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-shopper-context.md).
- Storefront Preview loads your storefront inside a Business Manager iframe. For Storefront Preview to work, the `frame-ancestors` Content Security Policy directive must allow both `'self'` and your Business Manager hostname (for example, `https://your-instance.commercecloud.salesforce.com`). The default value of `'self'` isn't sufficient. Extend the directive in `config.server.ts`. See [Security Response Headers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-security-headers.md).
- Previewing a local development environment isn't supported. To use Storefront Preview, deploy your storefront to a Managed Runtime environment.

## Preview Your Storefront

To use Storefront Preview:

1. In Business Manager, click App Launcher ![App Launcher](https://developer.salesforce.com/docs/media/sfnext/shared/appLauncher.png) and then select **Merchant Tools**, select the site associated with your storefront, and then click **Preview**.

   The storefront page opens in a new tab.

   **note:** You can also preview a page in Page Designer. In **Content > Page Designer**, click a page and then click **Preview**.
   If you get an error saying that the page has no associated page type, ask your administrator to deploy the Storefront Next cartridge for Page Designer. See [Deploy the Storefront Next Cartridge for Page Designer](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-pd-deploy-cartridge.html).

2. To view the storefront based on various settings, click the preview button on the banner of the preview site.

   ![Preview settings on the preview site](https://developer.salesforce.com/docs/media/sfnext/sfnext-preview-settings.png '{"class": "image-md"}')

   Enter preview settings for the site. All the preview settings are optional.

   a. To view the site for a specific customer group, select a customer group from the picklist.

   b. To see how the site looks on a specific date and time, select the effective **date** and **time** using the date picker in `On Date`. The date and time displayed is based on your computer's time zone and then converted to UTC time before sending the request that sets the context. If you don't specify a date and time, the preview reflects the current date and time.

   c. To trigger the promotion or campaign assignment and price books, which are assigned to a source code group, select the triggering source code from the picklist.

   d. To view the personalized prices, products, or promotions set up in Business Manager, enter the custom qualifiers as key and value pairs. The custom qualifier keys must be unique. You can define up to 20 custom qualifiers.

3. Click **Apply**.

   You can now view the storefront using the context you want to preview. Interact with the storefront to verify the applied context. For example, select a particular size for a product to see any available discounted price.
