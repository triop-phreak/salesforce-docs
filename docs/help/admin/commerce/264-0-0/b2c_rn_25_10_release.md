---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a2ad40fcf805a6430221010e8b181cc4f36517d3240bd176f1f56e7006b5642
title: 25.10 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_10_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6e44ae251314496d447dbd12edf5e02e0594dab40631c2b7fdb5be97df8d6ca
description: The B2C Commerce 25.10 release occurs between September 23 and November 04, 2025.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 25.10 Release

The B2C Commerce 25.10 release occurs between September 23 and November 04, 2025.

The B2C Commerce Release Notes provide information about new features and major feature enhancements. To review past release notes, see the [B2C Commerce Release Notes Archive](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_release_notes_archive.htm&type=5&language=en_US).

Customer-reported issues across Salesforce products and notifications about bug fixes are published in the [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). You can view the status of an issue and subscribe to notifications.

- **[Enhance Shoppers' Product Search Experience with Guided Questions](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_conversation_context_action.htm&release=264.0.0&type=5)**  
    Add an agent action to help shoppers get product recommendations faster. The agent now instantly generates questions after matching a shopper’s query to a product category.
- **[Help Shoppers Find More Product Options](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_shopping_agent_show_more.htm&release=264.0.0&type=5)**  
    The Show More feature helps shoppers find additional product options matching the search criteria, if there are more than three results displayed in the Shopping Agent search results. This feature allows shoppers to easily discover a wider variety of relevant products and compare them so they make the best purchasing decision.
- **[Changes to AI Credit Consumption](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_ai_credits.htm&release=264.0.0&type=5)**  
    AI usage for certain Salesforce B2C Commerce features no longer consumes credits.
- **[Improve Guided Shopping with the New Agent Template for B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_shopping_agent_v2.htm&release=264.0.0&type=5)**  
    The new agent template includes more topics and actions for B2C Commerce shoppers. The Agent’s product search capabilities now include images, rich content, category and facet filters, and multiple languages. Also, visual components are available for carousels, product details, cart, and order confirmation.
- **[Find Missing Product Images in Your Catalog](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_search_image_filter.htm&release=264.0.0&type=5)**  
    Use the Advanced Search Image filter to find products that are missing images or need image updates.
- **[Product Search Is Improved](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_storefront_imp.htm&release=264.0.0&type=5)**  
    The new unified data structure improves how the storefront sorts and displays products in a store. Search results are displayed faster, require less memory, and enhance the browsing experience.
- **[Customize User-Agent Logging for CSRF Security](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_customize_user_agent_log.htm&release=264.0.0&type=5)**  
    Meet compliance requirements and strengthen security monitoring by customizing User-Agent logging strings during Cross-Site Request Forgery (CSRF) token validation. Previously, strings longer than 32 characters were truncated. Now, you can increase the number of characters to capture more detail. You can also turn off logging entirely or set the number of characters to less than 32 to balance storage efficiency with detail.
- **[Notify Shoppers When a PayPal Order Needs Reapproval](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_order_reapproval.htm&release=264.0.0&type=5)**  
    Create a localized, personalized message to inform shoppers when an approved PayPal order amount increases and requires reapproval. Previously, a default message appeared if a payment amount needed reapproval.
- **[See Your Most Recent B2C Commerce Site at Login](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_site.htm&release=264.0.0&type=5)**  
    When you log in to Business Manager, Merchant Tools shows the last storefront that you viewed. Previously, you had to select a site at each login. Merchant Tools now also shows the full site name, making it easier to identify a site.
- **[Use Keyboard Shortcuts to Switch Between B2C Commerce Tools](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_applauncher_shortcut.htm&release=264.0.0&type=5)**  
    You no longer need to use the mouse to switch between tools. Instead, press Command+k (macOS) or Ctrl+k (Windows) to open the App Launcher and move between B2C Commerce tools.
- **[Set Up Page Shield Policies with Business Manager](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_page_shield_policies.htm&release=264.0.0&type=5)**  
    Page Shield policies make PCI 4.0 compliance easier and ensure that only trusted scripts run on sensitive pages, such as cart and checkout. Previously, you could configure the policies only with the Content Delivery Network (CDN) Zones API.
- **[Manage Site Traffic with Analytics and Custom Firewall Rules](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_bm_analytics.htm&release=264.0.0&type=5)**  
    Get insights into HTTP traffic and security data using the new analytics overview in Business Manager. To control incoming traffic, you can also create firewall rules.
- **[Improve SEO with Host Header Override Rules](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_host_header_override_rules.htm&release=264.0.0&type=5)**  
    Support a single hostname across multiple realms by creating a Host Header Override Rule for sites that use an external content delivery network (CDN). This rule replaces unique hostnames with a common hostname to maintain the single-hostname setup. Maintaining a single hostname improves SEO for your site.
- **[Add Checkout Links to Facebook and Instagram](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_add_checkout_links_for_meta_shops.htm&release=264.0.0&type=5)**  
    Meta retired on-site checkout on Facebook and Instagram in September 2025. To send shoppers to your website to complete purchases, add checkout links.
- **[Audit Product Changes in a Live Storefront](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_audit_production_events.htm&release=264.0.0&type=5)**  
    View the change history for B2C Commerce objects, such as products, prices, and content assets, in a production instance. Previously, change history recorded events only in a staging instance.
- **[Copy Components in Page Designer](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_copy_components_in_page_designer.htm&release=264.0.0&type=5)**  
    Create components once and reuse them across multiple pages by copying up to 10 components. You can paste a copied component into any region or component that accepts it. Copying components helps ensure consistent site-wide experiences when building Page Designer pages.
- **[Configure Page Designer Fingerprint Caching with TTL Control](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_fingerprint_caching.htm&release=264.0.0&type=5)**  
    Configure how long Page Designer fingerprints are cached by setting the Time to Live (TTL) value. This enhancement enables fingerprint caching for pages and components with schedule-based and locale targeting visibility rules. A Page Designer fingerprint identifies which version of a page to display based on its visibility rules and targeting configuration.
- **[Merge Baskets Consistently with One Script](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_merge_baskets.htm&release=264.0.0&type=5)**  
    Use the same merge script across controller and REST API implementations by invoking the new dw.order.mergeBasket business hook. Invoke the hook by using either the transferBasket endpoint and the merge=true parameter or the HookMgr in a controller. The dw.order.mergeBasket business hook unifies discrepancies between controller and REST API merging strategies. Replace your previous merging methods with the new business hook.
- **[Enhanced Category Assignment Control in Page Designer](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_category_assignments.htm&release=264.0.0&type=5)**  
    Page Designer now offers merchants greater flexibility when assigning landing pages to categories. Previously, assigning a page to a top-level category automatically included all sub-categories, which often required custom development to override. With this new enhancement, merchants can now choose whether to include sub-categories when creating or editing page assignments. This feature allows for more targeted and personalized customer experiences without the need for developer intervention.
- **[Make Targeted Price Adjustments Within Individual High-Scale Price Books](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_price_books.htm&release=264.0.0&type=5)**  
    Adjust prices within a specific price book without having to replicate all price books. Previously, you had to replicate all high-scale price books when moving from a staging to production or development instance. Now you can make targeted pricing changes to your production data for multiple regions.
- **[Push eCDN Log Events to More Storage Services](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_ecdn_logpush_support.htm&release=264.0.0&type=5)**  
    You can now use the CDN-API to send HTTP requests, Firewall, and Pageshield events to these destinations for immediate log visibility: AWS S3 bucket, Azure, Datadog, Google Cloud Storage, HTTPS, Kinesis, and Splunk.
- **[Access eCDN Logs in Log Center](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_ecdn_logs.htm&release=264.0.0&type=5)**  
    The log center includes eCDN error logs, including HTTP status codes 502-530, for proxy zones on B2C Commerce Production instances. Use these logs to monitor site performance and security.
- **[Set Reply-To Header for Email Messages](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_email_reply_to.htm&release=264.0.0&type=5)**  
    Control where email replies are sent by setting the Reply-To header using the new addReplyTo method in the dw.net.Mail class. This allows recipients to reply to a different address than the sender, such as replying to a support team address when the From address is a no-reply address.
- **[Add Unsubscribe Headers to Email for Mailing List Compliance](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_email_unsubscribe_headers.htm&release=264.0.0&type=5)**  
    Add List-Unsubscribe and List-Unsubscribe-Post headers to emails sent using the dw.net.Mail class to support compliance with email provider guidelines, including Google Sender Guidelines. Use the new setListUnsubscribe and setListUnsubscribePost methods to integrate with externally-managed mailing lists and enable one-click unsubscribe functionality.
- **[Enable Optional Request and Response Logging for HTTP Calls](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_service_request_response_logging.htm&release=264.0.0&type=5)**  
    Control request and response logging for outgoing service calls by enabling the Communication Log setting for individual services. When enabled, this feature logs request and response details including headers. This feature provides enhanced visibility into external service communications and helps you validate authentication headers and troubleshoot integration issues.
- **[Improve Image Performance with Modern Formats](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_modern_image_formats.htm&release=264.0.0&type=5)**  
    Upload AVIF and WebP images to your store’s Dynamic Imaging Service (DIS) for smaller file sizes and faster loading times. Most major browsers support these modern image formats, which provide a better user experience and enhanced image quality.
- **[Find Pages Faster with Improved Page Designer List](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_page_designer_list_improvements.htm&release=264.0.0&type=5)**  
    The Page Designer page list now includes enhanced search, sort, and filter capabilities to help you quickly locate the pages you need to manage. These improvements reduce the time spent navigating through large page collections and improve merchant productivity.
- **[Automatically Cache Non-Customized Pages for Better Performance](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_page_designer_serialization_caching.htm&release=264.0.0&type=5)**  
    Page Designer now automatically caches pages that don't use custom serialization logic, improving runtime performance. When a page doesn't have a custom serialize() function, the system caches its content for a configurable period.