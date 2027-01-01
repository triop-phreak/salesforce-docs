---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d82a0774ee3bb3b58864e0022b0e4ac32711cf5c71bd15a9a02c8ce04f21575
title: Set Up Granular Replication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_enable_granular_replication_for_your_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_enable_granular_replication_for_your_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8da4fa9c0a7d6d4cd4d153b161c483ed648c1fd298c92ea9691e06ceeac35262
description: Turn on granular replication in your staging and production B2C Commerce instances, and give merchandisers permission to publish individual objects.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Granular Replication

Turn on granular replication in your staging and production B2C Commerce instances, and give merchandisers permission to publish individual objects.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Feature Switches**.
2. Turn on **Granular Replications Feature**.
3. Click **Apply**.
4. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Roles & Permissions**.
5. Create a Merchandiser role or edit an existing role.
    1. To create a role, enter an ID and description.
    2. Click **Apply**.
6. Select the **Functional Permissions** tab.
7. For context, select **Organization**.
8. Grant access to the `Granular_Replication_Publish_Objects` permission.
9. Select any other merchandiser permissions that you need.
10. Click **Update**.
    
    ![Select Granular\_Replication\_Publish\_Objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_granular_repl_9.png)

#### See Also

- [Use Granular Replication (Video)](https://salesforce.vidyard.com/watch/SwPFKZcE94jzWyxUS6G79w)