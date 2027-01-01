---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d38d8c179bf15c2daaa8555af609fe4bc4be7f61e693439dfaf762c1477cce0f
title: 23.7 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_7_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_7_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecffa6ef946756e6960d9dcccbceda42df3888798b63e019e7c3ab68763f19ae
description: The B2C Commerce 23.7 release occurs June 15, 2023 through July 25, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.7 Release

The B2C Commerce 23.7 release occurs June 15, 2023 through July 25, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Configure Promotion Search Refinement with OCAPI and SCAPI](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_config_promo_search_with_apis.htm&release=264.0.0&type=5)**  
    You can now refine promotion searches in B2C Commerce OCAPI and SCAPI. Use the promotion search refinement APIs to generate and display results that help shoppers discover products that are on sale or part of a promotion.
- **[Get Coupon-Based Promotions with New Script API](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_get_coupon_based_promotions.htm&release=264.0.0&type=5)**  
    The `PromotionMgr.getActiveCustomerPromotions(boolean ignoreCouponCondition)` script API returns all active promotions including coupon-based promotions when ignoreCouponCondition set to true. You can use the returned promotions to expose promotions on your storefront. For example, display a callout message for coupon-based promotions on product detail or product list pages.
- **[Improve Product Discoverability with the Google Inventory Listings Cartridge](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_improve_discoverability_in_google.htm&release=264.0.0&type=5)**  
    The Google Inventory cartridge is a B2C Commerce direct integration cartridge. You can use the cartridge to list your local store products on Google’s free product listings. Shoppers can discover products in stores near them. This increases local store foot traffic.
- **[Receive Rejected Order Alerts in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_receive_rejected_order_alerts.htm&release=264.0.0&type=5)**  
    B2C Commerce Business Manager now displays an alert notification when orders are rejected by Salesforce Order Management. Users with access to the Business Manager orders module receive the alert and can review and act on rejected orders. The alert is also available in Slack when you connect your Business Manager instance to Slack.
- **[Script API Sort Methods Are Stable](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_script_api_sort_stable.htm&release=264.0.0&type=5)**  
    As required by ECMAScript 2019, the B2C Commerce Script API methods Array.sort() and Array.sort(function) are now documented as stable, so equal elements aren’t reordered as a result of the sort.
- **[Configure Up to 10 Categorization Conditions](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_config_categorization_rule_conditions.htm&release=264.0.0&type=5)**  
    When configuring a categorization rule in Business Manager, you can now set up to ten categorization conditions per categorization rule set. Previously, Business Manager supported five conditions per rule set while the API supported ten conditions per rule set.
- **[Update Social Selling Cartridges](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_upddate_social_cartridges_23_7.htm&release=264.0.0&type=5)**  
    Extend your social selling business functionality with the following updates. The updates cover common updates across all channels as well as channel specific functionality.