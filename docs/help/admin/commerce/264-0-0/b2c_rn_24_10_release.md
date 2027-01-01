---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0fa75f251a1a6c193c3dfa0216ff0b8645e0653ba7e6b29b5504625bc22f6c
title: 24.10 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_24_10_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_24_10_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f782c58b7bb0deb851d6cddd767beba4c64da2743e7fc3e3fd9c229d2c2fe6c7
description: The B2C Commerce 24.10 release occurs October 01, 2024 through October 31, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.10 Release

The B2C Commerce 24.10 release occurs October 01, 2024 through October 31, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Access Key Resources in the New Business Manager UI (Beta)](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_access_key_resources_in_new_bm_ui.htm&release=264.0.0&type=5)**  
    The new B2C Commerce Business Manager user interface (UI) was introduced as an open option in release 24.9. Release 24.10 includes improvements and several new features.
- **[Customize Your Search Index Rebuild Schedule](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_customize_search_index_rebuild_schedule.htm&release=264.0.0&type=5)**  
    Enhance your site’s search functionality by specifying on which days to rebuild your search indexes. Previously, you could schedule rebuilds only on a daily, weekly, or monthly basis.
- **[Get AWS SFTP Stability with Automatic Timeout Adjustment](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_enhance_aws_sftp_stability.htm&release=264.0.0&type=5)**  
    B2C Commerce now boosts the efficiency of SFTP transactions on AWS by preventing prolonged connection times. To mitigate issues related to delayed server responses, the timeout setting for an AWS SFTP connection now has a minimum threshold of 10 seconds.
- **[Enhance Origin Performance and Security with Advanced Protocols](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_enhance_origin_performance.htm&release=264.0.0&type=5)**  
    Boost your content delivery with the integration of Early Hints, HTTP/3, and HTTP/2 to Origin. These protocols reduce performance lag and enhance security, ensuring faster and safer data transmission. To optimize your service delivery, configure these settings using CDN-API or Business Manager.
- **[Implement Enhanced Security Controls in Commerce Cloud](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_implement_enhanced_security.htm&release=264.0.0&type=5)**  
    As announced in the 24.7 release notes, B2C Commerce now prevents traffic that doesn’t originate from Commerce Cloud eCDN from accessing hyphenated demandware.net host names, such as `staging-xxx.demandware.net`, to the Open Commerce API (OCAPI) or Storefront. Traffic through `demandware.net` doesn’t have eCDN controls in place, posing a potential risk to your data security. Origin Shielding for staging makes sure that all external traffic goes through the eCDN security layers before reaching your environment. The introduction of Origin Shielding for staging impacts Commerce Cloud customers who have implementations that involve direct calls to POD IPs.
- **[Discontinued Cloudflare Auto-Minification](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_replace_discontinued_cloudflare_auto_minification.htm&release=264.0.0&type=5)**  
    The auto-minification feature offered through Cloudflare CDN is no longer available. With the discontinuation of auto-minification, removing empty lines from HTML documents is now automated. This update, released with 24.8, offers a refined approach to page optimization for performance and search visibility. Investigate performing minification at build time.
- **[Sign Up for the Shop the Store Pilot](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_signup_for_shop_the_store_pilot.htm&release=264.0.0&type=5)**  
    Improve your B2C Commerce site’s functionality by letting shoppers refine product searches according to store-level inventory. The Shop the Store pilot feature integrates store inventory data directly into your storefront search and browsing capabilities, providing customers more-tailored shopping options. Additionally, there’s no need for custom platform modifications or workarounds, such as high-scale price books.
- **[Experience Improved Rule-Based Categorization](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_simplify_rule_based_categorization.htm&release=264.0.0&type=5)**  
    Rule-based categorization import and export is more efficient and accurate. It handles special characters better and export processes now automatically default to x-default when encountering an undefined locale.
- **[Auto-Renew Up to 500 eCDN Certificates per Zone](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_auto_renew_up_to_500_ecdn_certificates_per_zone.htm&release=264.0.0&type=5)**  
    Simplify your annual eCDN certificate renewal process by using Business Manager or CDN-API to auto-renew up to 500 certificates per zone. Previously, you could renew only 50 certificate at a time. When you create a CDN zone in a development, staging, or production instance, select eCDN Managed certificates.
- **[Get Better Null Basket Handling for Seamless Shopping](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_enhance_null_basket_handling.htm&release=264.0.0&type=5)**  
    We improved how null baskets are managed in the cache. If the storefront basket isn’t available or is null in the cache, it’s loaded from storage using the ORM primary key access. Only valid baskets are considered to make the shopping experience smooth and uninterrupted.
- **[Streamline Bonus Product Management](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_streamline_bonus_product_management.htm&release=264.0.0&type=5)**  
    Merge bonus products from the same promotion into a single basket. Missing fields under bonusDiscountLineItems > bonusProducts are now included in merged baskets. To align with OCAPI and SCAPI standards, empty merged baskets are now stored.
- **[View All Baskets in Hybrid Sites with getCustomerBaskets](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_view_all_baskets_with_getcustomerbaskets.htm&release=264.0.0&type=5)**  
    Hybrid sites can now use `getCustomerBaskets` to return empty baskets, providing you a full picture of your shopping baskets.
- **[Business Manager UI in Dutch](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_business_manager_ui_in_dutch.htm&release=264.0.0&type=5)**  
    The Business Manager user interface is now available Dutch. To choose this new language, select the respective value in the dropdown in your user profile settings.
- **[Boost Web Store Speed with Argo Smart Routing](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_boost_web_store_speed.htm&release=264.0.0&type=5)**  
    Salesforce now makes your web store even faster with Argo Smart Routing. Argo uses real-time global network data to route traffic around issues like brownouts, cable cuts, and packet loss, and move traffic along faster routes. This reduces HTTP time to first byte (TTFB) by an average of 30%, making your web store faster and more reliable for users. Argo is implemented for you. No action is required from you.