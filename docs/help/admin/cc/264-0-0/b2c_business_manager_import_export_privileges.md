---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b2a373943aeb5d30e8aaa1429dae386b34ff9f3245133af1f659062123309d2
title: Business Manager Import and Export Privileges in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_business_manager_import_export_privileges.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_import_export_privileges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2e3a00b8d3dac552f9480e53f4bd66a805cf02001dd21882034d570d34ba533
description: Give B2C Commerce users the Business Manager permissions that they need for Site Import/Export, the Import/Export modules, WebDAV access, and import/export jobs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Business Manager Import and Export Privileges in B2C Commerce

Give B2C Commerce users the Business Manager permissions that they need for Site Import/Export, the Import/Export modules, WebDAV access, and import/export jobs.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Give a user permission for:

- Site Import/Export, which includes all site information
- Import/Export for Operations information, such as job schedules
- Import/Export of site information, such as products and content
- WebDAV access to log files and import/export directories on the server
- WebDAV access to custom cartridges

To use the FTPClient scripts, request access to an FTP port from B2C Commerce Support.

Give users permission to run the file transfer and import/export jobs.

To set permissions, from the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Organization** | **Roles & Permissions**. For more about roles, see [Permissions, Users, and Roles in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_permissions.htm&release=264.0.0&type=5 "To keep B2C Commerce secure and efficient, assign and restrict access based on the roles you define. Users with write access to the Users and Roles & Permissions Business Manager modules (the Administrator role has these by default) can manage users and permissions.").

#### See Also

- [Import/Export Methods in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_methods.htm&release=264.0.0&type=5 "B2C Commerce offers several ways to add data to or extract data from your instance database.")
- [Import/Export Checklist in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_checklist.htm&release=264.0.0&type=5 "Plan, build, and maintain B2C Commerce import and export feeds through design, development on each instance type, and deployment.")