---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d72f5494286a8b591ed3263ac015219ab466858bd84de5a063a984fb5bffd1
title: Create a Shared Library in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_a_shared_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_shared_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f62b76ca01962671c110b09a621086893d0ee6555a429a4b8f785891c5130e15
description: Create and delete libraries or change the assignment of libraries only on staging and sandbox instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Shared Library in B2C Commerce

Create and delete libraries or change the assignment of libraries only on staging and sandbox instances.

You must have the appropriate permission to create and delete shared libraries. See Content Libraries, the _Permissions_ section. This functionality isn’t available on development or production instances. If you change libraries on staging instances, you can transfer the changes to development or production instances using data replication.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Content Libraries**.
    
    If you see unavailable fields, you have read-only permission. You can browse libraries, search for content assets, and read content asset data. But you can't modify data in these modules. If you have mixed permission to access one module (via different roles), the higher-level access is granted. See your administrator if you require write access.
    
    Libraries, library folders, and content assets are organized in a hierarchy. The hierarchy prescribes that roles with Read or Write access for libraries, library folders, and content assets require the same access level.
2. On the Libraries page, click **New** or a library **Edit** link.
3. On the Library page General tab, enter or edit the information and click **Apply**.
    
    Don’t use the same ID for a shared library and a site. Doing so can cause unexpected errors.

When the Library page General tab reappears showing the Site Assignments section, you can now assign a site to your library.