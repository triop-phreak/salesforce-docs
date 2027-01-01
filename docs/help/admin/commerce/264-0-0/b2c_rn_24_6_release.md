---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5098594709d3e62d947c6e649d448a06b241f5e34e8d39730400946602e895ff
title: 24.6 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_24_6_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_24_6_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86a4e2190f3fbcad50fe3d2771f77be16fbf3b2bafcee9b36f4e0af4bca6cb54
description: The B2C Commerce 24.6 release occurs May 21 , 2024 through June 27, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.6 Release

The B2C Commerce 24.6 release occurs May 21 , 2024 through June 27, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Create Active Data Sorting Rules](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_create_active_data_sorting_rules.htm&release=264.0.0&type=5)**  
    The Search Index Query Testing (SIQT) tool now supports sorting rules with active data sorting attributes. Get consistent sorting results in a storefront and when testing an active data sorting rule. Previously, if a sorting rule with active data was used in SIQT, the sorting used text relevance and didn’t consider active data.
- **[Search Engine Provides Better Performance](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_enhanced_search_engine_performance.htm&release=264.0.0&type=5)**  
    The search engine that provides results for `OrderMgr.searchOrder(s)` has been updated across multiple instances. This update is aimed at enhancing the performance of the search engine. No user impact or behavioral change is expected.
- **[Get Better SEO Search Results](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_get_better_seo_results.htm&release=264.0.0&type=5)**  
    In Business Manager, the Catalog URL rules now use the localizable display value for product attributes with the type Enum of String. The localizable display value improves readability and the SEO value of storefront URLs that use multiple languages. Previously, Product URL attributes used the non-localizable Value.
- **[Use Bots for Product Recommendations](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_give_shoppers_product_recommendations_with_bots.htm&release=264.0.0&type=5)**  
    Offer your shoppers bots that provide multichannel conversational product recommendations and add products to the cart with the new Commerce Concierge for B2C Einstein Bot template. Create an enhanced bot from the template and connect your store to a new Einstein bot. You can also use the new Commerce Concierge bot blocks to add functionality.
- **[Get Improved Search Index Performance](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_improved_search_indexing.htm&release=264.0.0&type=5)**  
    B2C Commerce has updated the search index rebuild process. The update decreases resource usage and improves performance, and an unchanged index is no longer published when no changes are detected. Previously, a redundant product update index task was executed following the index rebuild, and a new search index was published when no documents were altered.
- **[Service Framework Is Upgraded](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_service_framework_upgrade.htm&release=264.0.0&type=5)**  
    B2C Commerce is upgrading the supported SFTP algorithms in the service framework.
- **[Venezuela VED and VES Currency Codes Are Supported](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_use_venezuela_currency_code_ved.htm&release=264.0.0&type=5)**  
    Merchants doing business in Venezuela can now use the VED, VES, and VEF currency codes. Previously, only VEF was supported.
- **[Rogue Query Limits in B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rogue_query_limits.htm&release=264.0.0&type=5)**  
    To maintain the highest level of system performance and reliability, Salesforce B2C Commerce now restricts rogue queries that produce 10 thousand results or more. This restriction applies to queries configured in Business Manager or using the the `customer_search`, and `order_search` APIs (OCAPI Shop API) and `get orders` (SCAPI). To mitigate the risk of running a query with too many results, use targeted filters and offset values that limit results when querying data.