---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bde44471b7edbe78e4c22d0114c5a4a2ee893446eaad3fa1047dfe555b0c8805
title: 23.4 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_4_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_4_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bba05c16236776b26c08d43e748c40326ec593a69df326043595cc54b1f37e6d
description: The B2C Commerce 23.4 release occurs March 9, 2023 through April 4, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.4 Release

The B2C Commerce 23.4 release occurs March 9, 2023 through April 4, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Configure Origin Rules with CDN Zone APIs](https://help.salesforce.com/s/articleView?id=commerce.rn_configure_origin_rules_zone_apis.htm&release=264.0.0&type=5)**  
    Configure Phased headless rollouts of SFRA to PWA implementations with the new CDN Zone APIs. You can now migrate specific pages to a PWA origin without completely switching from SFRA to PWA. You can also create and update origin rules to direct traffic to a PWA origin.
- **[Extend Payment Processing with Salesforce Payment APIs](https://help.salesforce.com/s/articleView?id=commerce.rn_extend_payment_processing_with_apis.htm&release=264.0.0&type=5)**  
    Use the new Salesforce Payment APIs to connect with third-party order management systems or platform-specific custom features. The APIs support capture, cancel, refund, and updates. For example, you can directly cancel or refund a payment in an order failure event by cleaning up payment authorizations. The APIs are available as Script APIs.
- **[Grouped Taxation Applied to Import and Export Orders](https://help.salesforce.com/s/articleView?id=commerce.rn_group_taxation_active.htm&release=264.0.0&type=5)**  
    B2C Commerce now recognizes imported and exported orders created with group taxation and uses the group taxation method to calculate tax for those orders.
- **[Track Page Designer Rendering Performance](https://help.salesforce.com/s/articleView?id=commerce.rn_track_page_designer_performance_apis.htm&release=264.0.0&type=5)**  
    When editing in Page Designer, the page, region, and component rendering performance is now logged in your browser’s developer console. You can use the log to identify bottlenecks and optimize the rendering speed.