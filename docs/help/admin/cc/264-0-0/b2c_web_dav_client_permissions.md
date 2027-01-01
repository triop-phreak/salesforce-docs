---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2680eb0a6b895d3b1a68db16b42de80bade637b73c7278c9ec27302bcfac420
title: Configure WebDAV Client Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_web_dav_client_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_web_dav_client_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb4f0ca6a3273d78925f4776068f221c3851b53585d5afd47e241f957eab1a8b
description: Edit the JSON configuration document in Business Manager to set which API clients can access which WebDAV directories.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure WebDAV Client Permissions

Edit the JSON configuration document in Business Manager to set which API clients can access which WebDAV directories.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

WebDAV client permissions control which API clients can access your B2C Commerce WebDAV files and which directories each client can access.

To configure these permissions in Business Manager, create a JSON configuration document that conforms to the format described in [WebDAV Client Permissions JSON Format](https://help.salesforce.com/s/articleView?id=cc.b2c_webdav_client_permissions_json_format.htm&release=264.0.0&type=5 "The JSON configuration document for WebDAV client permissions lists each API client and the directories and operations it can access.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **WebDAV Client Permissions**.
2. In the large text field, edit the JSON configuration document as described in [WebDAV Client Permissions JSON Format](https://help.salesforce.com/s/articleView?id=cc.b2c_webdav_client_permissions_json_format.htm&release=264.0.0&type=5 "The JSON configuration document for WebDAV client permissions lists each API client and the directories and operations it can access.").
3. Save your changes.

Replicate WebDAV client permissions to production instances by selecting **Global** | **WebDAV Client Permission** in the replication tasks (click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Replication** | **Data Replication**).

To export WebDAV client permissions, select **Global Data** | **WebDAV Client Permissions** in the import and export tree (click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development** | **Site Import & Export**). The configuration file location within the generated .zip file is `webdav/client_permissions.json`.

Auditing turns on if **Change History** is turned on and **Sites & Preferences** is audited. Change entries are tracked as organization type within the sites scope.

#### See Also

- [WebDAV Client Permissions JSON Format](https://help.salesforce.com/s/articleView?id=cc.b2c_webdav_client_permissions_json_format.htm&release=264.0.0&type=5 "The JSON configuration document for WebDAV client permissions lists each API client and the directories and operations it can access.")
- [Access WebDAV Files for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_access_files_webdav.htm&release=264.0.0&type=5 "Use the folder browser in Business Manager to view and download WebDAV files. You can also use a third-party WebDAV client to view, download, upload, and delete WebDAV files.")