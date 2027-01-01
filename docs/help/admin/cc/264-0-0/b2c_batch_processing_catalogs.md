---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 795b5a35d386608d02b4e41b9016a536020364e7c98ae57341f70c8f88eb1e74
title: Configure Batch Processes for B2C Commerce Catalogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_batch_processing_catalogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_batch_processing_catalogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29ae59c5c39854666a8f39a441cc076ece2e801abaafcabe864ea1be67fbf7df
description: Use batch processing to perform large-scale, one-time merchandising operations on multiple catalogs, without editing each catalog individually. For example, update or delete category attributes, copy categories, or delete categories.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Batch Processes for B2C Commerce Catalogs

Use batch processing to perform large-scale, one-time merchandising operations on multiple catalogs, without editing each catalog individually. For example, update or delete category attributes, copy categories, or delete categories.

1. In Business Manager, go to the App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs**.
2. Select the **Catalog Search** tab, and in the search field, click **Find**.
3. Select the catalogs that you want to include in the batch process, and click **Edit Selected**.
4. Select the processing action and click **Next**.
5. Complete any additional steps for the specific action, and click **Next**.
6. Select **Finish**, and review the scheduled batch process.
    
    You can also view the scheduled batch processes by selecting **Products** | **Batch Processes for Products and Catalogs**. You can also view whether the process succeeded or failed.
7. If a process fails, view the log file for detailed information.
    
    Log files are in the Import/Export log directory. The file naming convention is Batch-Business\_Manager\_module\-timestamp.log. For example, ...\\sharedata\\sites\\Sites-Site\\units\\Sites\\impex\\log\\Batch-Products-20100128192425062.log. The log file can contain WARN, ERROR, or FATAL log messages. To see why a process failed, click the Download log file link and review the entries. See [B2C Commerce Log Files](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-log-files-overview.html).

#### See Also

- [B2C Commerce Catalogs](https://help.salesforce.com/s/articleView?id=cc.b2c_catalogs.htm&release=264.0.0&type=5 "B2C Commerce stores your product data in a catalog. A catalog is a collection of the products that you sell, organized into different categories. Every B2C Commerce site needs at least one catalog. Many organizations structure a catalog's categories to match a system of record, such as a Product Information Management (PIM) system.")