---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94dc054cb6d40cd1fefb2198657754b40d60b1f1509012e77ec3d4e12b3379a3
title: Scheduled Feed File Imports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_scheduled_offline_feed_file_imports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_scheduled_offline_feed_file_imports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24c0f8bc662c5145332b9e96119e8ae2028a58c15a4afbda253d294d11c6a899
description: Scheduled feed file imports automatically generate offline extracts on a set schedule in Point of Sale CMS after product pricing changes.
products:
  - Commerce
release: "264"
---
# Scheduled Feed File Imports

Scheduled feed file imports automatically generate offline extracts on a set schedule in Point of Sale CMS after product pricing changes.

## Full and Delta Product Feeds

Full and delta product feeds can change the list price and sales price of products. At the end of this feed run, an offline extract is generated. If the store-level pricing offline switch is turned on under CMS - Configuration & Setup, then this generates one file per store with the products in that store along with the list price, sales price, and store price.

For delta product feeds, the POS app consolidates all daily delta files into a single offline feed file. For example, if delta feeds are sent to Salesforce hourly, they are combined into one consolidated offline feed generated daily at the time specified by [Offline Database Refresh Time](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_offline_support_configuration_and_setup.htm&release=264.0.0&type=5 "Turn on and configure offline mode for your POS to confirm continuous operation during network outages.").

## Store-Level Pricing Off

- Full Product Feed: One offline file for all stores with all products.
- Delta Product Feed: One offline file with updated products only common for all stores.

## Store-Level Pricing On

- Full Product Feed: One offline file for all stores with all products.
- Delta Product Feed: One offline file with updated products only common for all stores.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Make certain that your product feeds include the product's GTIN, as this is necessary for scanning products in offline mode on the POS app.

## Multi-Region Pricing Feeds

When Multi-Region Pricing feeds are loaded into the system, offline extracts aren't automatically generated.

## Full and Delta Store Inventory / Pricing Feed

When Store Inventory/Pricing feeds are loaded in the system, offline extracts aren't automatically generated. To solve this, we can now generate offline extracts on a set schedule.

## Scheduled Offline Extracts

As multiple scheduled feeds can affect product pricing, offline extracts will now be generated at a set schedule.

- Full Offline - Once a Month
- Delta Offline - Once a Day

These jobs will be automatically created when the store-level pricing offline switch is enabled under [CMS - Configuration and Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_offline_support_configuration_and_setup.htm&release=264.0.0&type=5 "Turn on and configure offline mode for your POS to confirm continuous operation during network outages."). You'll be able to change the start time but not the frequency of the run.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Store pricing changes during the day won't be available immediately for offline usage.