---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3857ecc08a106074eef723130bba86f61212ed35a536b5205826b451ca2de345
title: Run Feeds Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_manage_manual_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_manual_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a8b50fc76f8e5910e3d60a109171267cbe25c16a8e0ef751f5ecc58094bbc8f
description: Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.
products:
  - Commerce
release: "264"
---
# Run Feeds Manually

Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important All feed files should be saved in a UTF-8 format else you receive an error during upload.

Here are some of the most common feed types:

Note: Refer to [Review Feed File Specifications](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs.htm&release=264.0.0&type=5 "Use data feeds to import and update critical product, inventory, pricing, and store data in Point of Sale. Data feeds include detailed specifications and examples, such as ASN, category, notification, and POS register feeds. Note that the POS register feed only updates existing registers and does not create new ones. You can also manage product bundles, inventory, promotions, store associates, and tax rates using data feeds. With data feeds, you can ensure your Point of Sale data is accurate and up-to-date, which leads to improved sales and customer satisfaction.") for a list of all feed types.

- Product - A feed that has all the products, i.e., clothes, shoes, furniture.
- Promotion - A feed that has all the active promotions, i.e., Spring Sales.
- Category - A feed that contains category information.
- Product Bundle - A feed that contains information about product groups or collections and includes the bundle id, description, list of products, etc.
- Store - A feed that contains the list of stores and includes the store id, store name, address, phone number, hours, etc.
- Store Inventory - A feed that contains information on product inventory and includes the store id, product id, quantity, etc.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note All feed files should be saved in a UTF-8 format else you receive an error during upload.

1. In CMS, go to **Feeds** | **Manual Upload**. ![A dialog shows the list of feed categories available to upload.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_manual_run_upload.png)
2. Select a feed type.![A dialog shows the feed types available in the product category.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_manual_run_feed_type.png)
3. Complete all required fields. ![A dialog shows the information required to accompany a full product feed file upload.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_manual_run_feed_file_spec.png)
4. Click **UPLOAD**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This operation overwrites data from the last feed that ran.

Tips

- Use labs environment - when testing a new feed or changes to field mappings do these tests in the labs environment.
- Debug with small files - when debugging, don't use large feed files. Modify the file so that it is as small as possible but still allows for debugging.

#### See Also

- [_Salesforce Help:_ Schedule Feed Runs](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.")