---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7f7a3abb95234af47719412f03d58b5a5811042e72d9a779f61838685f45dec
title: Transferring Files to an Instance in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_transferring_files_to_an_instance.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_transferring_files_to_an_instance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc52326e086c4dac4a4cba56b060c7a2bf74636efefcf5a92a94c35affa493d2
description: The first step in importing a feed is transferring it from an external server to the instance you want to import it into. Only XML from within a B2C Commerce instance can be uploaded or downloaded via APIs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Transferring Files to an Instance in B2C Commerce

The first step in importing a feed is transferring it from an external server to the instance you want to import it into. Only XML from within a B2C Commerce instance can be uploaded or downloaded via APIs.

See the API documentation, specifically, for _dw.net.HTTPClient_ and _dw.net.FTPClient_ for more information.

- **[Selecting a Transfer Method in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_transferring_files_to_an_instance.htm&release=264.0.0&type=5)**  
    There are different methods available for file transfer, depending on the security requirements of the instance you’re transferring files to. Use custom jobs to trigger file transfer automatically.
- **[Manually Add Files to Sandbox Instances in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_transferring_files_to_an_instance.htm&release=264.0.0&type=5)**  
    Since primary instance group instances require WebDAV to use authentication, use WebDAV to move files manually on sandbox instances. The WebDAV interface supports binary files (plain XML) and compressed files.
- **[Automating File Transfer Through Scripts in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_file_transfer_through_scripts.htm&release=264.0.0&type=5)**  
    Use B2C Commerce scripts to pull files into the cartridge.

## Selecting a Transfer Method in B2C Commerce

There are different methods available for file transfer, depending on the security requirements of the instance you’re transferring files to. Use custom jobs to trigger file transfer automatically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Different instances require different certificates.

The transfer method you choose when transferring files from B2C Commerce to an external system depends on the security requirements of the external system.

Import transfer methods depend on the security requirements of each instance.

The easiest secure transfer method to automate is an HTTPS PUT.

## Manually Add Files to Sandbox Instances in B2C Commerce

Since primary instance group instances require WebDAV to use authentication, use WebDAV to move files manually on sandbox instances. The WebDAV interface supports binary files (plain XML) and compressed files.

For a feed to appear in the Business Manager, the feed must be stored in the correct subfolder. For example, _catalog_ appears in the Import/Export section of Products and Catalogs, while _library_ appears in the Import/Export section of Content.

Accessing the Import/Export WebDAV share requires _File Transfer Manager_ privileges.

To Manually Add Files Using WebDAV from a Windows Machine:

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development** | **Development Setup**.
2. Copy the WebDAV Access Import/Export URL.
3. Add a network place pointing to the URL. Use the name and password you use to log on to the instance.
    
    Sometimes, you’re asked for the name and password three times when opening new directories within the cartridge.
4. Open the network place and copy the files into the Impex/src directory. You can also create directories.

## Creating File Transfer Jobs in B2C Commerce

To create a file transfer job, create the job and associate it with the file transfer pipeline you’ve created.