---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be2e67be6a5dfad760a29a922b46dcc927f1980ff3ef661559a527339edb8c9c
title: Store Groups - CMS Configuration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_store_groups_cms_configuration_and_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_groups_cms_configuration_and_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c4a5da9d88b771eea7dfe200a3b85c444c0cbc63b0da2609ae8fe0ae6dab101
description: Configure Store Groups and pricing in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Store Groups - CMS Configuration and Setup

Configure Store Groups and pricing in Point of Sale CMS.

Each store can belong to one store group. Store groups are alphanumeric strings that are set by the merchant. Store group IDs can be assigned in two ways: either manually or through store feed.

\*Manual configuration is designed for merchants who want to update just one or a few stores at a time. To add store group IDs to a larger number of stores, using the [store feed method](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_groups_cms_configuration_and_setup.htm&release=264.0.0&type=5) is recommended.\*

## Manual Configuration

1. In CMS, go to **Store Management \\> Stores**.
2. Create or edit a store.
3. Under **Store Group ID**, input the ID.
4. Save your changes.

## Store Feed and Feed Mappings

For the Store Feed, make sure there's a specific column designated for store group IDs. Map this column in Store [Field Mappings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_overview.htm&release=264.0.0&type=5 "The raw columns or attributes inside the feed file are transformed and mapped onto fields that the Point of Sale backend understands."), with the Target Field "store\_group\_id". An [example file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/StoresFeed.csv) can be found at the end of this article.

1. In CMS, go to **Feeds \\> Field Mappings \\> Stores**.
2. Under [Source Fields](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5 "Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations."), add the dedicated column manually or through a file upload.
3. Map the dedicated column to te Target Field "store\_group\_id".
4. After successful mapping, upload the Store Feed [manually](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_manual_run.htm&release=264.0.0&type=5 "Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.") or through a [schedule](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.").![Store Field Mappings with the Target Field store\_group\_id.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_feeds_field_mapping_stores.png)

## Setting Store Group Prices via CMS Field Mappings

1. In CMS, go to **Store Management \\> Feeds \\> Field Mappings \\> Store Group**.
2. Add **Source Fields** and map them accordingly to Target Fields.
3. After successful mapping, upload a full or delta Store Group Feed [manually](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_manual_run.htm&release=264.0.0&type=5 "Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.") or through a [schedule](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule."). For more details on the differences between full and delta, refer to [Store Group Pricing Feed Types](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_groups_cms_configuration_and_setup.htm&release=264.0.0&type=5).![Store Group Prices Target Fields Mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_field_mappings_store_groups.png)

## Store Group Pricing Feed Types

There are two feed types: Full and delta, both sharing the same field mappings. For the Store Pricing Group feed, the file must include columns for store group IDs, product IDs, and store group prices. These columns are mandatory—if they're missing, the feed upload will be aborted. Furthermore, missing values in required fields will result in an error during the upload process, with details added to the error logs, and the affected feed will be skipped.

Store Group Pricing (Full)

Full feeds are complete files that encompass all products available in all stores. Records within the full feed that pass validation will be inserted into the database. Any records not present in the feed will be deleted from the database. If the "StoreGroupPrice" is 0 or empty, the feed will be flagged as an error upload, logged in the error logs, and the problematic record will be skipped. An [example file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/storeGroupFullFeed.csv) can be found at the end of this article.

\*The image highlights how to upload a full store group pricing feed manually.\*

![Upload Full Store Group Pricing Feed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_store_group_pricing_full.png)

Store Group Pricing (Delta)

Delta feeds are an incremental feed that updates existing product information without requiring a full feed import. It has the same structure and fields as a full feed. Entries within the delta feed file will update existing records. However, if the "StoreGroupPrice" is 0 or empty, the record will be removed. Records not updated during the delta feed upload will remain in the database. An [example file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/storeGroupDeltaFeed.csv) can be found at the end of this article.

\*The image highlights how to upload a delta store group pricing feed through scheduling.\*

![Store Group Pricing Delta Feed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_store_group_pricing_delta.png)

## Setting Store Group Pricing via APIs

We offer these APIs for managing store group pricing:

 
| API | Description |
| --- | --- |
| GET/merchant/v1/admin/storegroup | Retrieves all store group prices |
| PUT/merchant/v1/admin/storegroup | Updates store group prices |
| POST/merchant/v1/admin/storegroup | Add store group price for a product |
| GET/merchant/v1/admin/storegroup/{storeGroupId}/{productId} | Retrieves store group price for a product by productId and storeGroupId |
| DELETE/merchant/v1/admin/storegroup/{storeGroupId}/{productId} | Deletes store group price for a product by productId and storeGroupId |

## Setting Store Pricing

Pricing can be set at either the store level, the store group, or both.

1. In CMS, go to **Store Management > Store Settings > Search**.
2. Configure the setting **Enrich store pricing to product**.

## Setting Offline Pricing

Enable offline pricing to retrieve store prices on the POS app. An offline product feed is required.

1. In CMS, go to **Store Management > Offline Configuration**.
2. Turn on the flag, **Enable Store Pricing in Offline Product Feeds**.