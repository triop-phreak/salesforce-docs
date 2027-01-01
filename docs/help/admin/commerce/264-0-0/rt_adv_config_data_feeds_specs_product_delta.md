---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4c7c9f660ff46c17f12e3a811f042e7747ffe39a327ea1f566f1de6f5f0c76e
title: Use Product Delta Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_product_delta.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product_delta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c70a646da3dc758a5bc5ac9f80359d02af9e0bd4d1e2a16c954c9470913ed193
description: The POS delta feed lets you update product information, such as price and inventory, and add new products. This incremental product feed minimizes bandwidth use and lets you provide frequent updates to the POS app offline product feed. Now you can keep your product information current without importing a full product feed each time. Improve efficiency with faster, targeted updates.
products:
  - Commerce
release: "264"
---
# Use Product Delta Feed

The POS delta feed lets you update product information, such as price and inventory, and add new products. This incremental product feed minimizes bandwidth use and lets you provide frequent updates to the POS app offline product feed. Now you can keep your product information current without importing a full product feed each time. Improve efficiency with faster, targeted updates.

- Modern POS App build: 7.16.5
- Platform Support: iPhone & iPad
- Offline Support:

## Upload a Product Delta Feed

CMS provides two options to upload feeds: Manual Upload and Scheduled Upload. The specifications for a product delta feed file can be found in [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Any product attribute columns in the product delta feed must exist in the original full product feed. If any new product attribute columns are added in a product delta feed the app will not behave correctly and the feed may fail. In the case new product attribute columns are required, the full product feed must be re-uploaded with that column prior to uploading any product delta feed with that new column.

![A screenshot shows the options for uploading data feeds in the CMS user interface.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_cms_options.png)

### Upload Manually

On selecting **Manual Upload** | **Products**, you see a section for Product (Delta Update).

![A screenshot shows the product delta update option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update.png)

Click **Upload** and you are prompted to choose a file, file type, and currency code. You are also prompted to enable add products, update products, or both.

![A screenshot shows the dialog for specifying the product delta update feed file.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update_feed_file_spec.png)

Click **Upload** to upload the feed and the feed confirmation status will be updated accordingly.

![A screenshot shows the status of a product delta update.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update_confirmation_status.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important All feed files should be saved in a UTF-8 (not to be confused with UTF-8 with BOM) format else you receive an error during upload. a

### Schedule an Upload

Select **Scheduled Upload** | **Add new schedule (+)** | **Product (Delta)**.![A screenshot shows tile with a plus icon to add a new feature schedule.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update_new_schedule.png)![A screenshot shows that CMS settings page for a data feed schedule.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update_schedule_details.png)

Here, a product delta feed schedule can be configured and saved. More details on how to schedule a feed can be found in [Schedule Feed Runs in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.").

## Configure Offline Database Refresh Time

Offline Database Refresh Time can be configured to set the amount of time before an automatic feed the download is triggered. This can be configured by going to CMS and opening **Store Management** | **Offline Configuration**.

![A screenshot of the CMS shows the offline configuration option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update_off_line_configuration.png)

![A screenshot shows the option to set the offline database refresh time.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update_off_line_configuration_refresh_time.png)

## POS App Behavior

### Update Feeds

There are three ways product delta feeds are updated:

1. On app launch
2. Manual download via Offline Logs
3. Automatic refresh based on Offline Database Refresh Time

When a product delta feed update is triggered by any of the above reasons, the app will check if there are any new product delta feeds to be downloaded. If that is the case, then it will automatically download the new product delta feeds and store them in the local offline feeds database.

### Offline Logs

On selecting the Offline Logs deep link in the hamburger menu, this screen displays. ![A screenshot shows examples of offline logs for delta feed updates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update_offline_log.png)

Here, the product delta feed is shown alongside the other feed types. The cell displays the number of records stored and the completion timestamp of the most recently downloaded feed.

On manual download press, if there are no new product delta feeds to be downloaded, it displays an error.

![A screenshot showing that no new product delta feeds are available for download.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_product_delta_update_offline_log_errror.png)