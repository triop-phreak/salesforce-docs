---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57e34085aaef47c193b3bd6a2b32549dbdc4a9d8f37d0b11a83f58d00af1bdfc
title: Shopper Consent Capture on PWA Kit and SFRA Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_marketing_storefront_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_marketing_storefront_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dcbe0b2580d528de54415bc566b863002bd098a93b6d7712e3cdba7b34c45c6
description: B2C Commerce with Agentforce Marketing supports consent capture on PWA Kit and SFRA storefronts. On PWA Kit, consent capture is available only for email subscriptions and can appear only in the footer. On SFRA storefronts, consent capture is available for SMS, email, and WhatsApp, and can appear in the footer, registration page, or checkout.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Shopper Consent Capture on PWA Kit and SFRA Storefronts

B2C Commerce with Agentforce Marketing supports consent capture on PWA Kit and SFRA storefronts. On PWA Kit, consent capture is available only for email subscriptions and can appear only in the footer. On SFRA storefronts, consent capture is available for SMS, email, and WhatsApp, and can appear in the footer, registration page, or checkout.

In Business Manager, create shopper consents to specify the channels that consents use and the site pages where you want consents to appear. See [Create a Shopper Consent](https://help.salesforce.com/s/articleView?id=cc.b2c_marketing_create_consents.htm&release=264.0.0&type=5 "Directly connect with your B2C Commerce shoppers by getting permission to send marketing communications according to the terms that you outline in the consent request.") for information about creating shopper consents.

On each site page where a consent can appear, for example, in the registration page on an SFRA storefront, a consent component checks whether a shopper consent is specified for that page. If the component finds a shopper consent for the page, the component displays opt-in consent checkboxes in the storefront. The shopper consents control how the checkboxes are displayed in the storefront, including the default checkbox states and required settings.

If your storefront displays consent checkboxes in the checkout page, B2C Commerce submits the consents in parallel with the order and doesn't block order placement. If your storefront displays consent checkboxes in the registration form, B2C Commerce captures the shopper's consent selections for the contact points the shopper provided, such as email address.

#### See Also

- [PWA Kit Managed Runtime Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pwa-kit-overview.html)
- [Salesforce Commerce Cloud PWA Kit](https://github.com/SalesforceCommerceCloud/pwa-kit)
- [Commerce C360 Consent Plugin](https://github.com/SalesforceCommerceCloud/plugin_commerce-c360-consent)