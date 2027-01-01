---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78b67ecbd82216e15f0c2cb7ae08ca18ee4b6dbf230f1589171c382ef8f21db3
title: Configure Batch Processes for B2C Commerce Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_batch_processing_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_batch_processing_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7919de3d2c2359b2ae19435c0caa482b24e21f2ac90f1b9d2216460ab575187e
description: To perform large-scale, one-time merchandising operations on many products efficiently, without editing each product individually, use batch processing for your products. For example, assign a product collection to a new category, remove discontinued products, set the same search or display attribute across many products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Batch Processes for B2C Commerce Products

To perform large-scale, one-time merchandising operations on many products efficiently, without editing each product individually, use batch processing for your products. For example, assign a product collection to a new category, remove discontinued products, set the same search or display attribute across many products.

1. In Business Manager, go to the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and select **Merchant Tools** | **site** | **Products and Catalogs**.
2. Select **Products**, and in Product Search, click **Find**.
3. Select the products that you want to include in the batch process, and click **Edit Selected**.
4. Select the processing action and click **Next**.
5. Complete any additional steps for the specific action, and click **Next**.
6. Select **Finish: Go to Batch Process**, and review the scheduled batch process.
    
    You can also view the scheduled batch processes by selecting **Products** | **Batch Processes for Products and Catalogs**. You can also view whether the process succeeded or failed.
7. If a process fails, view the log file for detailed information.
    
    Log files are in the Import/Export log directory. The file naming convention is Batch-Business\_Manager\_module\-timestamp.log. For example, ...\\sharedata\\sites\\Sites-Site\\units\\Sites\\impex\\log\\Batch-Products-20100128192425062.log. The log file can contain WARN, ERROR, or FATAL log messages. To see why a process failed, click the Download log file link and review the entries. See also [B2C Commerce Log Files](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-log-files-overview.html).