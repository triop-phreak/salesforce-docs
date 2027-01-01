---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cad7d162a62718d0d9a76857587b68dc0d5f1af550f685cb650b5530e52b9ae5
title: Refresh Product Cache for Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_refresh_product_cache_296589.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_refresh_product_cache_296589.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7afb83ace6d9538f72ca56801c91b6232ae6aaaf26a6c6a4952c8d18420f872a
description: The Customer Acquisition Management application uses on-platform caching to offer best-fit products and services to customers with the ability to scale with demand together with speed and reliability.
products:
  - Energy and Utilities
release: "264"
---
# Refresh Product Cache for Customer Acquisition Management

The Customer Acquisition Management application uses on-platform caching to offer best-fit products and services to customers with the ability to scale with demand together with speed and reliability.

1. In the App Launcher, click **Vlocity CMT Administration**.
2. Select **Maintenance Jobs**.
3. Run [Clear Managed Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_clear_managed_platform_cache.htm&language=en_US).
4. Run [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&language=en_US). Make sure to select the option **Delete Old Data**.
5. Run [Refresh Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_refresh_platform_cache.htm&language=en_US).
6. Go to **Vlocity CMT Administration** and select **Cacheable API Jobs**. Run [Regenerate Cached API Records](https://help.salesforce.com/s/articleView?id=ind.comms_regenerate_cached_api_records.htm&language=en_US). Select all the APIs and All Catalogs to run this job.
7. Go to Setup. Search and open **Custom Settings**.
8. Click **Manage** next to **sfiEnergyCAMModifiedProductsCode**.
9. Click **New** to add a product for which you want to regenerate the cache. Enter the required values for the **Name**, **Product Code** , and **isProcessed** fields, and click **Save**.
    
    Repeat this step for all the new products.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note
    
    The application will pick up the product for cache regeneration only if the **isProcessed** field is set to false.
10. Click **Edit** next to a record for the product that you want to modify. Edit the values of the fields as required. Click **Save**.
    
    Repeat this step for all the modified products for which you want to regenerate the cache.
11. To regenerate cached API Response for all the modified products, follow these steps:
    
    1. In the App Launcher, go to All Items and click Vlocity Scheduled Jobs.
    2. Click VEEDigitalSalesVIPCaching.
    3. In the Details tab, update the Email Address List field with a valid email address. A notification email is sent to this email address when the job gets completed.
    4. In the App Launcher, go to All Items and click EUC Administration.
    5. Under CAM Administration, click Cache-related jobs.
    6. To run the sfiEnergyCAMRegenerateCaching job, under Regenerate Cache Job, click Start.
    
    To check for completion of this job, go to Setup and search Apex Jobs. You may find multiple instances of jobs that are in progress. Wait until all jobs are completed before proceeding.