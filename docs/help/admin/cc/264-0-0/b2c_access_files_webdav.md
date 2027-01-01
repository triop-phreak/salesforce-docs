---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67054f6660ff2dfcc806dc4c2396df9e136392914dcb237fcb858184a8721f50
title: Access WebDAV Files for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_access_files_webdav.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_access_files_webdav.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e59b4994101412edfdaee614ee8744e142bc04230a0165eae18db0bcb371b8b3
description: Use the folder browser in Business Manager to view and download WebDAV files. You can also use a third-party WebDAV client to view, download, upload, and delete WebDAV files.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Access WebDAV Files for B2C Commerce

Use the folder browser in Business Manager to view and download WebDAV files. You can also use a third-party WebDAV client to view, download, upload, and delete WebDAV files.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Site Development** | **Development Setup**.
3. Click the **Folder Browser** tab.
4. Click a folder to open it.
    
    - To download a file, click the download icon under **Actions**.
    - To copy the directory URL to your computer's clipboard, click **Copy WebDAV URL**. Use the URL to access the directory in a third-party WebDAV client.
5. To use the folder browser to see the directory, click the folder icon beside the directory name in the **WebDAV Access** section.
6. Optional: To use a third-party WebDAV client to access a directory, go to the **Development Setup** tab.
7. In the **WebDAV Access** section, click the link icon beside a directory name to copy its URL to your computer's clipboard.
8. Paste the URL into the WebDAV client.
9. To access the WebDAV files from the WebDAV client, enter your WebDAV credentials.

#### See Also

- [Configure WebDAV Client Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_web_dav_client_permissions.htm&release=264.0.0&type=5 "Edit the JSON configuration document in Business Manager to set which API clients can access which WebDAV directories.")