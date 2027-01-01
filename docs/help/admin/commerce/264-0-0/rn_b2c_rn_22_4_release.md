---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a846258a8984e075b1daf7310656f75b1b4dc60c3851ec989ccdcc83a3d17a36
title: 22.4 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_22_4_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_22_4_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87d78559c8af2e5afb816e4f4cb844f9d5117ee66f1bf5455dc0e720bedf834e
description: The B2C Commerce 22.4 release occurs March 17, 2022 through March 29, 2022.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 22.4 Release

The B2C Commerce 22.4 release occurs March 17, 2022 through March 29, 2022.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, watch the [22.4 Product Release Preview](https://salesforce.vidyard.com/watch/qRoJ1wgNkGaaommuPNUYkA?) video or [download](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000001UQWg/dzQYBfD0typcv.G.wcfsssH.t6zMDvqxyWGQ4ftGHAk) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Get More Functionality with OCAPI 22.4](https://help.salesforce.com/s/articleView?id=commerce.ocapi224_release_w10695074_mc.htm&release=264.0.0&type=5)**  
    With the release of OCAPI 22.4, new functionality has been added to some Data and Shop APIs. You can now search and sort `creation_date` and `lastmodified_date` in more Data API searches. In Shop API, use the new `guest` flag for the Order response document to determine whether the order was created by a guest or a registered customer.
- **[Merge Variation Group Results](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_enable_additional_variation_group_display_settings_je.htm&release=264.0.0&type=5)**  
    Use the new merge global display setting in Business Manager to group the results of product variations and search hits as a single product hit. The setting applies to the site search and category level, including category fallback.
- **[Limit Source Code Group ID Characters](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_source_code_group_id_character_limit_je.htm&release=264.0.0&type=5)**  
    Source code group IDs are now limited to 28 ASCII characters. The limit applies to source codes defined using the Business Manager Source Code Creation page and through import. If a source code exceeds 28 ASCII characters, an error message states the character limit. Previously, source code IDs that exceeded 28 ASCII characters were truncated.
- **[OCAPI Caching on eCDN](https://help.salesforce.com/s/articleView?id=commerce.ocapi_caching_on_ecdn_jemc.htm&release=264.0.0&type=5)**  
    OCAPI caching is now supported on eCDN for the `GET products` API. OCAPI caching decreases the load of API requests to the origin, and improves the API response time by 50% or more - improving performance and load times.