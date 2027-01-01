---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08130ae02277aa82e8db7e3736dcefb86efbe31db97d75485d51db1f54b195fc
title: 22.3 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_22_3_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_22_3_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7145661abf478ce134a233d13f498c7125f3789b27743dca75713773e0f132a
description: The B2C Commerce 22.3 release occurs February 17, 2022 through March 22, 2022.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 22.3 Release

The B2C Commerce 22.3 release occurs February 17, 2022 through March 22, 2022.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, watch the [22.3 Product Release Preview](https://salesforce.vidyard.com/watch/dacrrKo6PBCKHKa4h5fhy9?) video or [download](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000000p9ze/vmhJmRgG2geLfWwzIGhoH9fD5lJ67AwPbvdaRYCQ3pE) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Enjoy the Lightning Design User Experience in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_bm_ui_update_je.htm&release=264.0.0&type=5)**  
    We added Lightning Design System to the most commonly used Business Manager features and app navigation. This update gives Business Manager the same user experience that you’ve come to expect from other Salesforce products.
- **[Boost Security with Content Security Policy Reporting](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_page_shield_roll_out_je.htm&release=264.0.0&type=5)**  
    To improve monitoring capabilities, we’re adding the capability to monitor JavaScript dependencies on ecommerce websites.
- **[Assign SKUs to Page Templates](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_pd_skuassignment_mc.htm&release=264.0.0&type=5)**  
    In Page Designer, you can now assign products SKUs to a PDP template, making it easier to create PDPs for one or many handpicked products. You can assign multiple product SKUs across categories to the template. For added efficiency, enter multiple SKUs (comma delimited) into the search field to return multiple results, and then complete a multi-selection in one step.
- **[Recursive Infinite Copies No Longer Supported](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_web_dav_je.htm&release=264.0.0&type=5)**  
    You can no longer use the WevDAV copy command to generate a recursive infinite copy in a B2C Commerce instance. When you use the command to copy a file’s content into itself, the destination is excluded because it exists. Excluding the copy prevents a recursive infinite copy that fills the file system.
- **[Use Custom Caches to Return Immutable Objects on Production Instances](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_custom_cache_w10671394_je.htm&release=264.0.0&type=5)**  
    Custom caches are designed to return immutable copies of the original objects stored in the cache. Previously, edge cases existed where objects and arrays in custom caches could be modified. This issue has been fixed.
- **[Promotion Bonus Product Limits](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_promotion_bonus_limits_je.htm&release=264.0.0&type=5)**  
    Promotion bonus products are limited to a total of 50 product SKUs. Previously, you could set promotion bonus products to more than 50 SKUs.
- **[Get Complete the Set Recommender Types for Products Without Shopper Interactions](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_complete_the_set_je.htm&release=264.0.0&type=5)**  
    Einstein Product Recommendation now generates Complete the Set recommender types for products that have no or minimal shopper interactions. Einstein Complete the Set finds the closest matching product with an assigned set and assigns the set to the product. After the product has sufficient product-to-product interactions, it’s assigned to its own natural set. Previously, new products and products with minimal shopper interactions were excluded from Complete the Set recommendations.
- **[Use More Product Verticals in Einstein Complete the Set](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_complete_the_set_verticles_je.htm&release=264.0.0&type=5)**  
    Einstein Complete the Set now includes the health, party supplies, and office supplies product verticals. The expanded list also includes beauty, cosmetics, home furnishing, sporting goods, and gym equipment.
- **[Export Controls Notice](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_export_controls_notice_je.htm&release=264.0.0&type=5)**  
    In compliance with export control and economic sanctions laws and regulations where Salesforce operates, service to and from Cuba, Iran, North Korea, Syria, the regions of Crimea, Luhansk, or Donetsk is restricted without prior government authorization. As a result, customers, merchants, and shoppers from restricted locations are unable to access Salesforce-supported sites.