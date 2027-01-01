---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec5d8d5a6532d77be7aede1775499864c871a5ffda05c0bafb63dd5e4dbb2173
title: Deploy Commerce Apps Across Instances with Data Replication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_comm_apps_data_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_comm_apps_data_replication.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 545cfef7568ef44c9ff0c12a1355ede6c2b7d0bb810575efce0618dfae317c6f
description: Install and configure the Commerce App Package (CAP) on a staging instance and then publish the package to production using the new SITE_COMMERCE_FEATURE_STATE replication group. Run code replication before data replication to deploy cartridge dependencies first and prevent run-time errors when configuration tasks reference custom code or hooks.
products:
  - Cross Cloud
release: "262"
---
# Deploy Commerce Apps Across Instances with Data Replication

Install and configure the Commerce App Package (CAP) on a staging instance and then publish the package to production using the new SITE\_COMMERCE\_FEATURE\_STATE replication group. Run code replication before data replication to deploy cartridge dependencies first and prevent run-time errors when configuration tasks reference custom code or hooks.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, click App Launcher, and then select **Administration** | **Site** | **Replication** | **Code Replication**. See [Create a Code Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_code_replication_process.htm&language=en_US). Then select **Administration** | **Site** | **Replication** | **Data Replication**. Run data replication by using the `SITE_COMMERCE_FEATURE_STATE` replication group. See [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&language=en_US) and [Data Replication Tasks in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&language=en_US).

![Run data replication by using the SITE\_COMMERCE\_FEATURE\_STATE replication group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_b2c_comm_apps_data_replication.png)

#### See Also

- [_Salesforce Help_: Commerce Apps for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_commerce_apps.htm&language=en_US)
- [_Salesforce Help_: Reinstall Commerce Apps After Upgrading to B2C Commerce Version 26.7](https://help.salesforce.com/s/articleView?id=cc.b2c_reinstall_commerce_apps.htm&language=en_US)