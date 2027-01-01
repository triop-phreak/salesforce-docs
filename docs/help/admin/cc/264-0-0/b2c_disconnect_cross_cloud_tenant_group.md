---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9a83f1235437c0c20dc65e8cb4f0cdbb40d64445aea413fd1dc988e7eac608f
title: Disconnect a Cross-Cloud Tenant Group for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_disconnect_cross_cloud_tenant_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_disconnect_cross_cloud_tenant_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fdc77cc3544024eb03f060a4efdf861bf8a9bf2b8c16a7f945b6350d5f4a550
description: To disconnect a cross-cloud tenant group, clear the tenant group information from the B2C Commerce database.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Disconnect a Cross-Cloud Tenant Group for B2C Commerce

To disconnect a cross-cloud tenant group, clear the tenant group information from the B2C Commerce database.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

We recommend that you initiate the org disconnect from the Salesforce org. After the tenant group information clears, pair your B2C Commerce instance with another Salesforce tenant. Include your instance in the tenant group that belongs to that Salesforce org.

If the Salesforce org can’t initiate the disconnect, clear the tenant group information by using the **Disconnect** option in Business Manager Cross Cloud Trust.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The **Disconnect** option appears only if your B2C Commerce instance has a tenant group.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Cross Cloud Trust**.
3. Select the **Tenant Group** tab.
4. Confirm that the listed tenant group is the group that you want to disconnect.
5. Click **Disconnect**.

#### See Also

- [Cross Cloud Trust for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_cross_cloud_trust_overview.htm&release=264.0.0&type=5 "Use tenant groups to configure and manage trust setup across clouds and services.")