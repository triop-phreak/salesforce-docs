---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33f09081d727838537c58900a82b44265c6f7ac4cf547454e6609156af280649
title: Export Store Inventory Delta
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_export_store_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_store_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e94cb62e5c2af16be42cab89ba354d5da34b4a80d3682c4b3656838bd79e9a0c
description: Export only the changes to your Point of Sale store inventory to improve efficiency and save time. The Store Inventory Delta Export runs daily and exports inventory data from the previous day. With a focus on efficiency, you can maintain data continuity.
products:
  - Commerce
release: "264"
---
# Export Store Inventory Delta

Export only the changes to your Point of Sale store inventory to improve efficiency and save time. The Store Inventory Delta Export runs daily and exports inventory data from the previous day. With a focus on efficiency, you can maintain data continuity.

## Set Up the Store Inventory Delta Job

1. In CMS, go to **Feeds** | **Export Jobs**.
2. Create a new job by clicking on the + sign.
3. Select Store Inventory Delta.
4. Fill out the required fields. See [Configure and Manage Export Jobs](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_export_jobs.htm&release=264.0.0&type=5 "Use export jobs to extract data from Point of Sale by using Secure File Transfer Protocol (SFTP). Configure and schedule these jobs in CMS to automate data extraction, and monitor their progress in the Export Logs for timely, efficient data retrieval.") for instructions on how to do so. ![A screenshot shows the settings for a store inventory delta export.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_export_store_inventory_settings.png)
5. Click **SAVE.**

## Update Store Inventory

When placing an order in the POS app, adjusting the product’s store inventory or [uploading a store inventory feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_inv_price.htm&release=264.0.0&type=5 "The Point of Sale store inventory feed is used for the Find-In-Store feature. On the PDP, a user can opt to see if a product is available in a nearby store.") in CMS will refresh the inventory data. When the Store Inventory Delta Export is running, it will export the updated products with the field mappings if configured.

![A screenshot shows the field mapping for a store inventory delta export.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_export_store_inventory_field_mapping.png)

## Check the Exported File

To check an exported file, access the destination folder you configured when setting up the Store Inventory Delta Job. Check the latest exported file by verifying the updated products and exported columns. ![A screenshot shows an example store inventory delta export.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_export_store_inventory_export_example.png)