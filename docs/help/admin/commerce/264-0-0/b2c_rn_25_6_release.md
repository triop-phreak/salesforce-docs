---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d90e3fa7d5617d9712317d3bcf4efdd0e8ec72cefd3ad1057744d04dec828fbf
title: 25.6 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_6_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2719b7ae7da1dbb07c06d4b0f985564adce03aa3aeec4e522493e1c29e21f285
description: The B2C Commerce 25.6 release occurs May 15, 2025 through Jun 28, 2025.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 25.6 Release

The B2C Commerce 25.6 release occurs May 15, 2025 through Jun 28, 2025.

Stay current with all the important B2C Commerce product updates by reviewing the release notes

To review past release notes, check out the [B2C Commerce Release Notes Archive](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_release_notes_archive.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Enhance Business Manager Efficiency with the New User Interface](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_bm_ui_default.htm&release=264.0.0&type=5)**  
    The new Business Manager user interface (UI) is now the Business Manager default UI. The new UI provides a modern and efficient interface for administrators, merchandisers, and other Business Manager users. If needed, you can switch back to the classic UI by updating the UI preference. In Business Manager, select My Profile > Preferred UI style: Classic.
- **[Find and Switch Apps and Modules with the Enhanced App Switcher](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_bm_app_switcher.htm&release=264.0.0&type=5)**  
    Use the enhanced Business Manager app switcher to search for apps and modules in Business Manager, and use keyboard navigation to browse through options.
- **[Ensure Accurate Custom Attribute Values with Language Fallback](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_accurate_attributes.htm&release=264.0.0&type=5)**  
    We updated `MultiValueCustomAttributes` to respect your language fallback settings. Now, if a custom attribute is requested in a language without a translation, and fallback is disabled, no value is returned. This ensures data accuracy.
- **[Ensure Basket Validation for SCAPI Calls](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_basket_validation.htm&release=264.0.0&type=5)**  
    The basket validation hook, `dw.ocapi.shop.basket.validateBasket`, is now triggered for both OCAPI and SCAPI calls.
- **[Track Category Assignments in Change History](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_change_history.htm&release=264.0.0&type=5)**  
    Use Business Manager's Change History to track assignments between storefront categories and sorting rules. This additional change history gives you a complete record of all changes. Now you can easily manage and audit your storefront configurations. Previously, category assignments to sorting rules were tracked in campaigns or AB-tests.
- **[Set the Default for Include Vowels and Y to No for Coupon Codes](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_include_vowles.htm&release=264.0.0&type=5)**  
    The default setting for generating coupon codes now excludes vowels and the letter Y. This change helps prevent system-generated coupon codes that are potentially offensive or confusing.
- **[Optimize Page Designer Performance with Fingerprint Caching](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_page_designer_cache.htm&release=264.0.0&type=5)**  
    Use a new caching mechanism for the fingerprint calculation in Page Designer. This change significantly reduces the load time for pages and components without visibility rules, enhancing the overall user experience.
- **[Ensure Accurate Page Previews with Enhanced Hostname Handling](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_accurate_page_previews.htm&release=264.0.0&type=5)**  
    To generate accurate preview links, Page Designer now considers all configured hostnames in the Alias file. This avoids Cross-Origin Resource Sharing (CORS) issues with AJAX calls, and ensures that your storefront previews are reliable, consistent, and reflective of the live storefront experience. Previously, Page Designer used only the https-host from the alias file in Business Manager to decide which hostname to use for the preview link.
- **[Secure Your Business Manager Import Export Access](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_secure_import_export.htm&release=264.0.0&type=5)**  
    Use the new `Access_Customer_and Customerlist_Impex` permission to restrict access to the customers and customer list in the Business Manager Import and Export module. The new permission is a site-specific functional permission that enhances data security and compliance. Now, only authorized users can import and export data.
- **[Stream Logs to Third-Party Platforms for Enhanced Monitoring](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_stream_logs.htm&release=264.0.0&type=5)**  
    Log Center now supports streaming logs to Dynatrace, SumoLogic, and AWS Elastic Cloud. This integration gives you access to more third-party log aggregation tools.
- **[Updates To OCAPI and SCAPI APIs](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_apis.htm&release=264.0.0&type=5)**  
    This release introduces several enhancements to the Open Commerce API (OCAPI) and the Storefront Commerce API (SCAPI) to improve performance, and enhance developer experience.