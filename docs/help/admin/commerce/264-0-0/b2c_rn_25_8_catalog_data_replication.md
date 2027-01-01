---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db6142df732a92420778e17fbbce35fd8f1e8f81388642c30ff27753f2119857
title: Speed Up Catalog Data Replication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_8_catalog_data_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_8_catalog_data_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e912dba6ec77a690218e50b90893e4a6f8d71302465bb02c6944caec0dc843d
description: Configure your data replication processes to replicate only catalog data and exclude static content such as images. This configuration reduces replication time, especially for large catalogs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Speed Up Catalog Data Replication

Configure your data replication processes to replicate only catalog data and exclude static content such as images. This configuration reduces replication time, especially for large catalogs.

**Where:** This change applies to B2C Commerce.

**How:** To replicate only catalog data, use one of these options.

- In Business Manager, click App Launcher, and then select **Administration** | **Replication** | **Data Replication**. Click **New**, and select a Target and Page Cache invalidation option. For the Global replication task, deselect **Static content** for all or individual catalogs.
- In the ExecuteDataReplication Job Step, select the catalogs that you want to exclude static content from during replication, and set the ReplicationConfiguration parameter to `exclude-static`.

#### See Also

- [_Salesforce Help_: Data Replication Tasks in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&language=en_US)
- [Job Step ExecuteDataReplication](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/upcoming/jobstepapi/html/index.html?target=jobstep.ExecuteDataReplication.html)