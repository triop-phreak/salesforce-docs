---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84192c7901d643844759e3b699d3df7632f35af5f57cfe05fb1f27ea710e962a
title: 24.3 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_24_3_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_24_3_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bf20d684b5e442da149648113303ddae7f3eb0c67339af034f1749ac70d786a
description: The B2C Commerce 24.3 release occurs February 27 , 2024 through March 28, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.3 Release

The B2C Commerce 24.3 release occurs February 27 , 2024 through March 28, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Prioritize Resource Bundle Lookup](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_configure_resource_buldle_lookup.htm&release=264.0.0&type=5)**  
    You can now change the order of the resource bundle lookup and give priority to the WebDAV resource bundle. The default lookup first checks the resource bundle IDs of the code cartridges assigned to your site and then checks WebDAV. If you have resource bundles with the same ID in the cartridge and WebDAV, the cartridge resource bundle is always selected over the resource bundle in the WebDAV location (`/webdav/Sites/Dynamic/[SiteID]/resources/`) . You can now use a toggle to switch the order to check WebDAV first.
- **[Display Alert Messages in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_display_alert_messages_in_business_manager.htm&release=264.0.0&type=5)**  
    Display alerts as a persistent banner on the top of every Business Manager page. Alerts can relate to Business Manager modules and are only visible to users with permissions to access the module. Salesforce might also use the enhanced alerting framework to display critical system messages to Business Manager users.
- **[Add More Product Line Items per Basket](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_enforced_product_line_item_per_basket_limit.htm&release=264.0.0&type=5)**  
    If your site was limited to 50 line items per basket, the maximum number is increased to 200. This new limit doesn’t affect users who have been granted a lower or higher limit.
- **[Prepare for Changes to Sever-Side Web-Tier Caching](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_prepare_for_changes_to_scapi_sever_side_web_tier_caching.htm&release=264.0.0&type=5)**  
    If you provision your SCAPI zone with short code, SCAPI caching is enabled by default after March 12, 2024, and the feature switch SCAPI Server-Side Web-Tier Caching is has no effect. If you enroll in SCAPI before March 12, 2024, you can continue to enable SCAPI caching in Business Manager. To enable caching, in Business Manager, select **Administration** | **Feature Switches**, and turn on SCAPI Server-Side Web-Tier Caching.
- **[Allow Duplicate Terms in Search Phrases](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_allow_duplicate_terms_in_search_phrases.htm&release=264.0.0&type=5)**  
    B2C Commerce search now accepts long-tail search phrases with duplicate search terms. When an exact match for a given phrase is found, the suggestion processor returns highly relevant search results. Previously, duplicate words in long-tail search phrases were autocorrected to slightly different versions. Autocorrecting terms in the search phrase can result in irrelevant search results.
- **[Partitioned Cookie Explicit Expiry Mode](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_partitioned_cookie_explicit_expiry_mode.htm&release=264.0.0&type=5)**  
    Admins can now use the new Partitioned Cookie Explicit Expiry Mode to control if an expired partitioned cookie is sent for an existing partitioned cookie.