---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fe0f9ac0ff35c9e286050ffd7c217c29586d7f676a828cbc35af218f08c4f58
title: 26.1 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_26_1_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dee1bab83df0fce2a6f0eb9a6770d1a8106554f655dd7ba43174728d67342eca
description: The B2C Commerce 26.1 release occurs between December 4, 2025 and January 29, 2026.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 26.1 Release

The B2C Commerce 26.1 release occurs between December 4, 2025 and January 29, 2026.

The B2C Commerce Release Notes provide information about new features and major feature enhancements. To review past release notes, see the [B2C Commerce Release Notes Archive](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_release_notes_archive.htm&type=5&language=en_US).

Customer-reported issues across Salesforce products and notifications about bug fixes are published in the [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). You can view the status of an issue and subscribe to notifications.

- **[Access Developer Documentation in a Unified Location](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_unified_dev_doc.htm&release=264.0.0&type=5)**  
    In response to your feedback, we have combined the developer documentation for B2C Commerce, B2C Commerce API (SCAPI), and Composable Storefront into a single table of contents. You can now find what you need faster without switching contexts between product guides. A centralized API reference page also provides a single starting point for technical specifications.
- **[Launch Agentforce for B2C Commerce from More Places in Your SFRA Storefront](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_shopping_agent_launch_locations.htm&release=264.0.0&type=5)**  
    Give your customers more ways to chat with the Shopping Agent for B2C Commerce by selecting different launch locations. Add agent access from an icon in the site header, from a shopper's search suggestions, or a floating icon at the bottom of each storefront page.
- **[Guide Shoppers to Manually Add Coupons](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_shopping_agent_apply_coupon.htm&release=264.0.0&type=5)**  
    The B2C guided shopping agent now helps shoppers manually apply coupons to the cart and clearly shows complex discounts in the cart summary and order confirmation pages. To enable the B2C Commerce Coupon Management agent topic, contact your Salesforce account executive.
- **[Help Shoppers Find Products Faster with Guided Questions](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_shopping_agent_actions.htm&release=264.0.0&type=5)**  
    Streamline the shopping experience with intelligent, guided search options. The B2C shopping agent prompts shoppers with relevant search results and follow up questions, leading shoppers to find the right product faster. For example, if a shopper searches for running shoes, the agent displays a list of running shoes and then asks follow-up questions based on the surface type, such as trail, road, or track.
- **[Add Adyen as a Salesforce Payments Option](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_adyen.htm&release=264.0.0&type=5)**  
    Integrate your existing Adyen merchant accounts into Salesforce Payments for B2C Commerce. Unify payment processing by managing all your accounts natively within Salesforce.
- **[Access Site Controls from the Administration App](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_storefront_controls.htm&release=264.0.0&type=5)**  
    Access the Site Selector, Storefront Preview, and Toolkit controls directly from the Administration app in Business Manager. You no longer need to switch to the Merchant Tools app, making it easier to preview your storefront and complete other site management tasks.
- **[Get Consistent Storefront Preview URLs](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_preview_url.htm&release=264.0.0&type=5)**  
    Storefront preview URLs from Business Manager are now reliable and reflect the live storefront experience. The preview URL is generated based on the vanity hostname defined as the SEO alias instead of using the generic hostname. This improved consistency also applies to previews generated from the list and detail pages for Product and Content in Business Manager.
- **[Automatically Recover Inventory Availability After an Interruption](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_oci_status_sync.htm&release=264.0.0&type=5)**  
    Omnichannel Inventory now triggers a recovery when a data stream interruption is detected, thus preventing gaps in availability updates. The recovery uses one of the two simultaneous export slots. If you use custom processes for full Omnichannel Inventory availability exports, review potential resource contention.
- **[Use Analytics and Data Features in Non-Production Environments](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_cip_non_prod.htm&release=264.0.0&type=5)**  
    Test integrations, validate dataflows, and develop configurations with non-production B2C Commerce instances.
- **[Streamline Subdomain Management with Wildcard Custom Hostnames](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_ecdn_wildcard_hostnames.htm&release=264.0.0&type=5)**  
    You can now use a single wildcard configuration in eCDN to cover multiple subdomains. For example, setting up \*.merchantsite.com manages hostnames like shop.merchantsite.com and blog.merchantsite.com. This reduces the overhead of managing multiple custom hostnames.
- **[Manage eCDN Rate Limits in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_1_ecdn_rate_limits.htm&release=264.0.0&type=5)**  
    You can now configure and manage embedded CDN rate limits directly in Business Manager. Previously, these settings were only accessible via the CDN Zones API. Use the intuitive interface to adjust rate limits quickly, optimize performance, and ensure compliance with traffic management policies.