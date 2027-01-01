---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7019798cb8cf85fc8beeb30635cb7d62a12c64b8accd7edb39dadb7b3f5cb1f
title: Verify User Permissions for New Stricter WebDAV Zip Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_w7623312_webdav_perms_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7623312_webdav_perms_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 128a309a06998fc8a638014c38f35dad8c6097e74f4ac954724425b3989a8a6c
description: B2C Commerce supports an extension to the WebDAV protocol that allows a client to pack files and folders into a zip archive at the server. With this release, the permission check for creating WebDAV zip archives is stricter.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Verify User Permissions for New Stricter WebDAV Zip Check

B2C Commerce supports an extension to the WebDAV protocol that allows a client to pack files and folders into a zip archive at the server. With this release, the permission check for creating WebDAV zip archives is stricter.

What: There are two changes to the permission check:

- Previously, the user-required access only to the folders to be zipped. Now, the user must have write permission for the folder where the zip file is created. If the user doesn’t have write permission, the app server responds with a 403 (Forbidden) message.
- Previously, the user could archive /impex/src, including all of its subfolders to a zip file, even if the user didn’t have read permission to some of the subfolders. Now, a permission check occurs for each file and folder the user wants to archive. If the user doesn’t have at least read permission to a subfolder, the subfolder is not part of the zip archive. If the user doesn’t have read permissions to any subfolders, the zip archive is just an empty folder.
    
    To help you identify if this new stricter permission check affects you, we introduced a new log message to the security logs in Release 20.5. An example of the message is as follows: \[2020-03-12 09:11:45.764 GMT\] \[DW-SEC\] User: 'johndoe' (Sites), IP: 136.147.56.1, \[UnauthorizedZipAttempt\] : No permission to zip \[src/subfolder\] to \[src.zip\]. (in IMPEX)

How: Make sure WebDAV users have write permissions to folders where the WebDAV zip process creates the archive. If necessary, grant the user write permission to /impex/src or use a wildcard to grant the user write permission to WebDAV path /impex/\*. Make sure users have read permissions to all folders to be included in zip archives. If necessary, grant users read permission to the folders or use a wildcard to grant read permissions to a folder and all its subfolders.

#### See Also

- [Using WebDAV](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/import_export/b2c_using_web_dav.html)