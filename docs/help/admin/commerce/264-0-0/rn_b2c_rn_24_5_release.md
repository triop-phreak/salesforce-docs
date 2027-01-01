---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eacd882427e12774a0510dbb46500d9305561829cc0479dcab1994efd87b5a6e
title: 24.5 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_24_5_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_24_5_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a70d8aa50e0d7078a74c8d0e0156ad719914fbe3612336c62ba6efa8d9c69a
description: The B2C Commerce 24.5 release occurs April 23 , 2024 through May 30, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.5 Release

The B2C Commerce 24.5 release occurs April 23 , 2024 through May 30, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Enhance Order Access Security with the Allow List](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_enhance_order_access_security.htm&release=264.0.0&type=5)**  
    Enable the Allowlist feature on the Limit Storefront Order Access setting if you aren’t yet limiting Storefront Order Access at all. This feature enhances security, ensuring that the customer ID of the current session is identical with the customer ID used for the creation of the order being accessed.
- **[Upgrade Your Security Posture with eCDN WAFv2](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_ecdn_wafv2.htm&release=264.0.0&type=5)**  
    B2C Commerce announces the upgraded version of our eCDN, now featuring WAFv2, bringing a host of advanced security features to safeguard your online presence.
- **[Five Minute Minimum Period Enforced for WAF Log Retrieval](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_5_minute_interval_wafv2.htm&release=264.0.0&type=5)**  
    A minimum period of five minutes is now enforced for retrieving WAF logs. This enhancement prevents setting the end time for log requests within five minutes of the current time.
- **[Refine and Customize Promotions](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_refine_and_customize_promotions.htm&release=264.0.0&type=5)**  
    The Business Manager Promotion Refinements feature now offers expanded support for custom product attributes. With this update, users can now create refinable promotions that utilize custom localizable product attributes, as well as custom product attributes of type enum-of-string and enum-of-int. This enhancement addresses the previous limitation where Business Manager users could not set up refinable promotions with these specific custom attribute data types or localizable attributes.
- **[Faster Stores Page Performance](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_faster_store_page_performance.htm&release=264.0.0&type=5)**  
    B2C Commerce has significantly improved the performance of the Stores page in Business Manager. Users now experience much faster load times when searching for stores and viewing search results. This enhancement makes it easier and more efficient for merchandisers to manage, search, and update stores within the Business Manager module. Previously, users encountered performance issues when displaying 200 results per page in the Business Manager store module.
- **[SCAPI Taxation APIs](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_scapi_tax_apis.htm&release=264.0.0&type=5)**  
    The following ScriptAPI methods are available to support SCAPI external Taxation APIs with hooks. Previously, SCAPI hooks and external taxation excluded each other, and SCAPI hooks could only be used if external taxation wasn’t in use. They can now be used together.
- **[Patch Product Variations with OCAPI and SCAPI](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_patch_variations_ocapi_scapi.htm&release=264.0.0&type=5)**  
    OCAPI Baskets API and SCAPI Shopper-Baskets API now support patching of variations within product bundles in a single call. This enhancement allows for more efficient and streamlined management of product bundles, making it easier for developers to update multiple variations within a bundle without the need for multiple API calls. The update also improves the overall developer experience and increases productivity for developers managing complex product bundles.