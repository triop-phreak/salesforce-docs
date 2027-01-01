---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98017e4417fab427b7ae4ffba18ee51834f246283287f9b5257be8935a5be5d8
title: Enable the Optimized Fetch Products Feature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_enable_the_optimized_fetch_products_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54f8063abfd880b73208f67ad24640dca0775e9cbd2320f676a608f14d0f4c0a
description: Improve the usability and response time of your Advertising Sales Management app by optimizing how products are fetched on the media planning grid.
products:
  - Media
release: "264"
---
# Enable the Optimized Fetch Products Feature

Improve the usability and response time of your Advertising Sales Management app by optimizing how products are fetched on the media planning grid.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

## Feature Overview

When you add a placement in the media planning grid, and begin typing a product name in the Search Product field, a list of suggestions are shown in a dropdown list.

You can improve the response time of the planning grid by optimizing the Fetch Products feature. Optimization can be enabled for each media type's planning grid such as Digital Media, TV Media, Print and Radio. After you enable the optimized Fetch Products feature, the media planning grid creates a cache of all its products.

Note that once this cache is created any changes to the product catalog, such as adding a product or updating an Ad Space Specification, [Clear the Cache After Updating Ad Product Information](https://help.salesforce.com/s/articleView?id=ind.media_asm_clear_the_cache_after_updating_product_information.htm&release=264.0.0&type=5 "Every time a product is added to Advertising Sales Management, or data about an AdSpace Specification is changed, run the Clear Managed Platform Cache and Refresh Platform Cache jobs.").

## Industries CPQ and Fetch Products Optimization

You can also choose to use a combination of Salesforce CPQ and the optimized Fetch Products feature. Enable this combination if the number of products in your org is so high that the cache size causes issues with your system. In this case, [Enable the isProductFetchServerEnabled Custom Setting](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_isproductfetchserverenabled_custom_setting.htm&release=264.0.0&type=5 "Create the isProductFetchServerEnabled custom setting and enable it for the optimized Fetch Products feature to work in your Advertising Sales Management org along with Industries CPQ."). If you enable the isProductFetchServerEnabled custom setting, you are not required to clear the cache after you update the product information, to ensure that the latest products are available in the media planning grid.

## Customize the Level of Optimization

After enabling optimization, you can then [Customize the Optimized Fetch Products Feature](https://help.salesforce.com/s/articleView?id=ind.media_asm_customize_the_optimized_fetch_products_feature.htm&release=264.0.0&type=5 "Customize the optimized Fetch Products feature to show fewer or more options in the dropdown list, to require fewer or more characters before products are suggested, and so on.") to show fewer or more options in the dropdown list, or to require fewer or more characters before products are suggested.

To enable and customize your media planning grid response time optimization, follow these instructions:

- **[Enable the Optimized Fetch Products Feature for the Digital Media Planning Grid](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature_for_the_digital_media_planning_grid.htm&release=264.0.0&type=5)**  
    For better usability and app response times, update the sfiAdsDigitalGrid Flexcard.
- **[Enable the Optimized Fetch Products Feature for TV Media Planning Grid](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature_for_the_tv_media_planning_grid.htm&release=264.0.0&type=5)**  
    For better usability and app response times, update the sfiAdsTvGrid Flexcard.
- **[Enable the Optimized Fetch Products Feature for Print Media Planning Grid](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature_for_the_print_media_planning_grid.htm&release=264.0.0&type=5)**  
    For better usability and app response time, update the sfiAdsPrintGrid Flexcard.
- **[Enable the Optimized Fetch Products Feature for the Radio Media Planning Grid](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature_for_the_radio_media_planning_grid.htm&release=264.0.0&type=5)**  
    For better usability and app response time, update the sfiAdsRadioParentGrid Flexcard.
- **[Enable the isProductFetchServerEnabled Custom Setting](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_isproductfetchserverenabled_custom_setting.htm&release=264.0.0&type=5)**  
    Create the isProductFetchServerEnabled custom setting and enable it for the optimized Fetch Products feature to work in your Advertising Sales Management org along with Industries CPQ.
- **[Clear the Cache After Updating Ad Product Information](https://help.salesforce.com/s/articleView?id=ind.media_asm_clear_the_cache_after_updating_product_information.htm&release=264.0.0&type=5)**  
    Every time a product is added to Advertising Sales Management, or data about an AdSpace Specification is changed, run the Clear Managed Platform Cache and Refresh Platform Cache jobs.
- **[Customize the Optimized Fetch Products Feature](https://help.salesforce.com/s/articleView?id=ind.media_asm_customize_the_optimized_fetch_products_feature.htm&release=264.0.0&type=5)**  
    Customize the optimized Fetch Products feature to show fewer or more options in the dropdown list, to require fewer or more characters before products are suggested, and so on.
- **[Applying Product Filters to Ad Products](https://help.salesforce.com/s/articleView?id=ind.media_asm_applying_product_filters.htm&release=264.0.0&type=5)**  
    The GetCachedProducts element in Vlocity Integration Procedures (VIP) call an Apex class that fetches products corresponding to media types, and is stored inside the platform’s cache. You can apply filters to the products so that the required products are fetched for the media types.
- **[Use Salesforce CPQ Context Rules to Fetch Products](https://help.salesforce.com/s/articleView?id=ind.media_asm_use_salesforce_cpq_context_rules_to_fetch_products.htm&release=264.0.0&type=5)**  
    Salesforce CPQ's context rules are used to retrieve Digital media products. To enable context rules to fetch digital media products, you must create a data mapper, configure an integration procedure, and then ensure that the isProductFetchServerEnabled custom setting is configured.