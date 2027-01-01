---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af352b1b49121d4470a571011ab87a974cd3973ec85c7eaf5cf68cec8c76abdf
title: 22.7 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_22_7_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_22_7_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ae3508ddfdb01e629889c294a71807b82a362506bb1178f02eae00fa51fc1d1
description: The B2C Commerce 22.7 release occurs June 16, 2022 through July 26, 2022.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 22.7 Release

The B2C Commerce 22.7 release occurs June 16, 2022 through July 26, 2022.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, [download](https://org62.my.salesforce.com/sfc/p/000000000062/a/3y000000h4lO/MrPwsTexRW.ihW3iTAQrDH2c8XRzQWe9BhnqQzQxjbQ) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Inclusive Language Updates in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_inclusive_language_22_7_je.htm&release=264.0.0&type=5)**  
    As we refine language in our products to more accurately reflect inclusivity, we replaced the word “master” with “main” or “base” in the Business Manager user interface and our documentation. To avoid any effect on customer implementations, we didn’t make any API changes.
- **[API Encryption Parameter Has Been Changed](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_ocapi_order_export_mc.htm&release=264.0.0&type=5)**  
    The encryption parameter that handles encrypted and masked payment instrument data, including credit card, bank account, and driver license numbers, in the `dw.order.Order.getOrderExportXML` API has been completely revised.
- **[Limit Allowed Component Types](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_pd_limit_component_types.htm&release=264.0.0&type=5)**  
    Developers can now limit which components are added to a region by defining an allowlist in `component_type_inclusions` in addition to the existing blocklisting via `component_type_exclusions`.
- **[Get More JavaScript Features and Functionality with Compatibility Mode 22.7](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_compatibility_mode_22_7_je.htm&release=264.0.0&type=5)**  
    With compatibility mode 22.7, the B2C Commerce server-side JavaScript engine supports more elements from ECMAScript 6 (ES6) and later. You can access new and expanded features, including top-level built-in types and methods for existing classes.
- **[Track Internal User Access to Sensitive Business Manager Functionality](https://help.salesforce.com/s/articleView?id=commerce.sensitive_bm_tracking.htm&release=264.0.0&type=5)**  
    The Commerce Cloud Security model regarding actions taken by Salesforce employees on customer realms have been enhanced to include transparent logging of all sensitive areas. When any read or write action is taken on a sensitive area, the Business Manager username of the Salesforce employee, the area, and the action is recorded in the security log available for customer use. The goal of the security control is to make the actions of Salesforce employees, via observation or through changes of realm-specific customer information, more apparent.
- **[Enjoy a Business Manager Refresh](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_business_manager_refresh_22_7_je.htm&release=264.0.0&type=5)**  
    To enhance usability, we've updated some aspects of the Business Manager user interface.