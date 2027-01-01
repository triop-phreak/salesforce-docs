---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebd414924b96b7eb378c1f55dfc9191a68d25e8c6f7c5e67459e30ddcb5f8b7f
title: Configure Batch Creation of Sub-Orders (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_batch_creation_of_suborders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_batch_creation_of_suborders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8abaa2dbd62ec32cc3e6b6ef96a4521eb6d47bbdae2d077994dcf427f462546
description: When you create a final order from an enterprise quote, the system automatically initiates the generation of sub-orders. This bulk, asynchronous process that runs in the background, saves time when you are generating a large number of orders at once. You can enable this feature in the CPQ configuration setup.
products:
  - Communications
release: "264"
---
# Configure Batch Creation of Sub-Orders (Managed Package)

When you create a final order from an enterprise quote, the system automatically initiates the generation of sub-orders. This bulk, asynchronous process that runs in the background, saves time when you are generating a large number of orders at once. You can enable this feature in the CPQ configuration setup.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

As part of the Enterprise Sales Management migration, in case you haven't done so earlier, ensure you migrate the ESM\_CreateSubOrdersInBatch integration procedure. Additionally, add the ESMCreateSubOrdersInBatchProcName configuration setting and set its value to ESM\_CreateSubOrdersInBatch. For more information, see [Download and Deploy Enterprise Sales Management Datapacks](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&language=en_US).

1. From the App Launcher, find and select **Vlocity CMT Administration**.
2. In the Custom Settings section, click **CPQ Configuration Setup**.
3. Find the ESMCreateSubOrdersInBatch field and set its value to true.
4. To configure the number of orders created per batch, find the ESMBatchSizeForCreateSubOrders field and enter your desired batch size.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Setting this value too high may cause the process to exceed Salesforce Governor Limits, especially if the orders contain Member Groups.
5. Save your changes.