---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63167cec35bf1e3d30a30fd8f912c9f0b3b445e854d63c1e9f3baf3af282f2c5
title: 24.7 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_24_7_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_24_7_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b57f5f4ba01f68fa9fe39a0c41a860a2730f9724d0a24f12ce4cfc8ca5225d3c
description: The B2C Commerce 24.7 release occurs June 25 , 2024 through July 25, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.7 Release

The B2C Commerce 24.7 release occurs June 25 , 2024 through July 25, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Migrate Your Zones to eCDN with WAFv2](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_ecdn_upgraded_with_wafv2.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce now uses eCDN with WAFv2. WAFv2 brings advanced security features to safeguard all your zones, both existing and new. You can migrate your existing customer zones from WAFv1 to WAFv2 as a self-service option. You can configure eCDN WAFv2 settings directly through the Business Manager UI or CDN Zones API for new zones. In addition, eCDN with WAFv2 integrates ruleset enhancements that improve firewall security and reduce false positives, improving threat detection accuracy and minimizing disruptions to normal operations.
- **[Search Response Times Are Quicker](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_faster_search_response_times.htm&release=264.0.0&type=5)**  
    B2C Commerce has improved the performance of the common category lookup in storefront search and search refinement. Based on internal testing, the search engine calculates search refinements two times faster. With improved search, your users experience faster storefront response times, providing a smoother browsing experience.
- **[Import and Export Dynamic Categorization Rules](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_import_and_export_dynamic_categorization_rules.htm&release=264.0.0&type=5)**  
    In Business Manager, easily import and export dynamic categorization rules, including the excluded product list. The Catalogs Import & Export feature now updates the catalog.xsd schema with detailed information on categorization rules and excluded products within the catalog tag structure. Previously, you couldn’t import and export the dynamic categorization rules.
- **[Import External Coupon Redemptions](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_import_external_coupon_redemptions.htm&release=264.0.0&type=5)**  
    You can now update the status of a coupon redeemed outside of B2C Commerce using the new Coupon Redemption API (`/organizations/{organizationId}/coupons/actions/redeem)`. To identify the source of redemption for an external coupon, use a custom reference ID or any custom string. You can also add an optional email address to the redemption for further tracking and communication. To update multiple coupon redemptions at one time, use the new `ImportCouponCodeRedemptionsStep` job step. This bulk import, which works only in merge mode, streamlines the process of managing multiple redemptions at scale.
- **[Get Enhanced Security with TLS v1.3](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_tls_v13_support.htm&release=264.0.0&type=5)**  
    The B2C Commerce service framework now supports TLS v1.3 for outgoing HTTP calls made from the platform. TLS v1.3 provides enhanced security features that don’t require complex configuration. It offers modern encryption standards that protect against known vulnerabilities and supports secure integration with third-party partners. If you encounter connectivity issues while using TLS v1.3, contact Support for assistance.
- **[Implement Enhanced Security Controls in Commerce Cloud](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_implement_enhanced_security_in_commerce_cloud.htm&release=264.0.0&type=5)**  
    Commerce Cloud is implementing a new security measure that blocks traffic to staging instances that doesn’t originate from Commerce Cloud eCDN from accessing the hyphenated demandware.net hostname. This change rejects all calls using ‌hyphenated hostnames, such as staging-, to access the Open Commerce API (OCAPI) or Storefront.