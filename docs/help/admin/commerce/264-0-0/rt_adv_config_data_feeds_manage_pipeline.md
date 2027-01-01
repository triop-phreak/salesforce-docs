---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d12388182ccb8184bcc488ff61c9e4ef1467d65a45f5b861d3a643d9e37493fd
title: Create a Feed Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_manage_pipeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_pipeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a60c1bd2075ef944dd97650bc24405e1946741920f05bc30adff994d1e06aa11
description: Create feed pipelines in Point of Sale to schedule feed types to run in a specified order. Running feed pipelines on a set schedule keeps your data current and accurate. Configure the pipeline, add the feed types, and set the schedule. You can also edit a pipeline as business needs change.
products:
  - Commerce
release: "264"
---
# Create a Feed Pipeline

Create feed pipelines in Point of Sale to schedule feed types to run in a specified order. Running feed pipelines on a set schedule keeps your data current and accurate. Configure the pipeline, add the feed types, and set the schedule. You can also edit a pipeline as business needs change.

## Create a Feed Pipeline

1. In CMS, go to **Feeds** | **Scheduled Upload**.
2. Click the + icon.
3. Select Pipeline.
4. Set the Schedule by specifying the time, repeat interval, and days.![A screenshot shows the scheduling details for a data feed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_pipeline_create.png)
5. (Optional) Import a scheduled feed immediately using the Import Now feature.Refer to [Import a Data Feed on Demand](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_import.htm&release=264.0.0&type=5 "Import a scheduled Point of Sale data feed immediately with the Import Now feature. The Import Now functionality allows you to force a scheduled feed to run when you need the most up-to-date information. Ensure that your data is current and drive timely decision-making.").
6. Click **SAVE**

## Add Feeds to a Pipeline

1. Go to the PIPELINE tab.
2. Click the + icon.
3. Select the feed type(s). Note that adding a feed will automatically generate a new tab.
4. Fill out the fields in each feed you add including Feed Source Type, Filename(s), and Auxiliary Settings. For the basics of creating scheduled jobs in the CMS refer to [Schedule Feed Runs in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule."). ![A screenshot shows the specification of a data feed to add to a pipeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_pipeline_add.png)
5. Click **Verify** to verify the feed source.
6. Click **SAVE**.

## Change the Sequence and Deleting Feeds

1. To change the sequence, go to the PIPELINE tab.
2. Drag one feed type and drop it on top of another.![A screenshot of a list of feeds in a pipeline shows the reorder handle and delete icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_pipeline_order.png)
3. To delete a feed, click the red trash icon to the right of the feed.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important The product feed must be the first feed type in the pipeline.

## Special Use Cases

These instructions outline how to create and edit a pipeline based on use case.

### Full Pipeline

For running a full pipeline, you'll need the Product, Inventory Full, Inventory Deta, Pricing, and Sizing feeds with [Map Data Feed Fields](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5 "Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.") configured for each feed. ![A screenshot shows a full pipeline of data feeds.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_pipeline_uc_full.png)

### Inventory Pipeline (Full)

For full inventory loading, you'll need to configure a Inventory Full and Inventory Delta feed. You'll need to pass these two files to Point of Sale via SFTP.

- The first file should include "store\_id", "product\_id", and "quantity".
- The second file should include "store\_id", "product\_id", and "store\_online\_quantity".

![A screenshot shows the list of feeds for a full inventory pipeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_pipeline_uc_inv_feeds.png)

Additionally, you'll need to set the Store Inventory Field Mappings including "store\_id", "product\_id", "quantity", and "store\_online\_quantity".

![A screenshot shows the field mapping needed for a full inventory pipeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_pipeline_uc_inv_maps.png)

Point of Sale will process each file separately and add the respective values to the store's in-store and online stock.

### Inventory Pipeline (Delta)

For running a delta inventory pipeline, you'll need to configure an Inventory Delta feed with two files.

- The first file should include "store\_id", "product\_id", and "quantity".
- The second file should include "store\_id", "product\_id", and "store\_online\_quantity".

![A screenshot shows the list of feeds for a delta inventory pipeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_pipeline_uc_inv_delta_feeds.png)

Additionally, you'll need to set the Store Inventory Field Mappings including "store\_id", "product\_id", "quantity", and "store\_online\_quantity".

![A screenshot shows the field mapping needed for a delta inventory pipeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_pipeline_uc_inv_delta_maps.png)

Point of Sale will process each file separately as well as add or remove the store's in-store and online stock accordingly.