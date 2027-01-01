---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c8cb309fef7acab50f33567b2892da6197419e0256186d823747242ebba1968
title: Data Replication in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd526a2535868c3899e4a74008c38230719ec5f782aa294335765f025e0f68d3
description: Data replication copies data, metadata, and files from staging to a development or production instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Data Replication in B2C Commerce

Data replication copies data, metadata, and files from staging to a development or production instance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You can't use replication to copy data from staging to a developer sandbox. To populate a developer sandbox with data, export the data from staging and then import it to the sandbox.

Data replication functions at two levels:

- Global replication includes configuration information and data that applies to your entire organization, such as catalogs and price books.
- Site-level replication includes data belonging to one or more specified sites, such as campaigns and promotions, coupons, search indexes, and the site content library.

- **[Data Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_processes.htm&release=264.0.0&type=5)**  
    Each data replication process copies data, metadata, and files or reverts the most recent data replication copy.
- **[Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5)**  
    Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.
- **[Global Data Replication Tasks](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&release=264.0.0&type=5)**  
    Global data replication tasks handle data that applies to your entire organization, such as catalogs and price books.
- **[Site-Specific Data Replication Tasks](https://help.salesforce.com/s/articleView?id=cc.b2c_site_specific_data_replication_tasks.htm&release=264.0.0&type=5)**  
    Site-specific data replication tasks handle data that belongs to one or more individual sites, such as campaigns and promotions, search indexes, and the site content library.
- **[Reading Data Replication Logs in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_reading_data_replication_logs.htm&release=264.0.0&type=5)**  
    B2C Commerce logs on the staging and target instances record the progress of data replication processes. To troubleshoot replication problems, examine the logs on the source instance first. If the logs don't show any failures, check the logs on the target instance.
- **[Undo a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_undo_data_replication_process.htm&release=264.0.0&type=5)**  
    When you undo a data replication, data on the target instance reverts to the values from before the most recent data replication process that included publishing. Only run an undo process after a data replication process of type Publishing or Transfer & Publishing.
- **[Business Manager Module Data Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_bm_module_data_replication.htm&release=264.0.0&type=5)**  
    The tables in this section map the data managed in Business Manager modules to data replication tasks.
- **[Granular Data Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_granular_data_replications.htm&release=264.0.0&type=5)**  
    Granular replication complements and enhances existing B2C Commerce data replications but doesn't replace them.