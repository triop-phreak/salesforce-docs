---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31d91d05a8262974951cadcc98563bd638c6f15a04846cf5bfa93dc2cb00ce22
title: Clear the Cache After Updating Ad Product Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_clear_the_cache_after_updating_product_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_clear_the_cache_after_updating_product_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceb27f7b9d1f6493e42f22c2de89fe3ebbe855b7b7d9225ec0afd9da18bdc993
description: Every time a product is added to Advertising Sales Management, or data about an AdSpace Specification is changed, run the Clear Managed Platform Cache and Refresh Platform Cache jobs.
products:
  - Media
release: "264"
---
# Clear the Cache After Updating Ad Product Information

Every time a product is added to Advertising Sales Management, or data about an AdSpace Specification is changed, run the Clear Managed Platform Cache and Refresh Platform Cache jobs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Vlocity CMT Administration**.
2. Click **Maintenance Jobs**.
3. Start the **CLEAR MANAGED PLATFORM CACHE** job.
    
    When the job is complete, a success message is shown.
4. Start the **REFRESH PLATFORM CACHE (FULL)** job.
    
    When the job is complete, a success message is shown.

The cache is now cleared. When you search for a product from the media planning grid, the cache of all products in Advertising Sales Management is once more created with the available data.