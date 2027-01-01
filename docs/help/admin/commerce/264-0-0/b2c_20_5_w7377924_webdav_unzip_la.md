---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a9471f4f0b60eb54edcec77fe14558d15f796d4302a226bf240e11e24758ea0
title: Verify User Permissions for New Stricter WebDAV Unzip Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_5_w7377924_webdav_unzip_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_5_w7377924_webdav_unzip_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32d09e88aa29b5456fbbc30921d529a3f206c22747d4f5c7817117b26db4459a
description: A new stricter permission check for WebDAV unzips requires that you check your configuration to make sure unzip works as expected.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Verify User Permissions for New Stricter WebDAV Unzip Check

A new stricter permission check for WebDAV unzips requires that you check your configuration to make sure unzip works as expected.

Why: B2C Commerce supports an extension to the WebDAV protocol that allows a client to unzip an archive at the server. With this release, the permission check for WebDAV unzips is stricter. Previously, when the client was authenticated as a user (not a client ID), you could unpack a zip file in folders /impex and /impex/src even if files were written to subfolders that the user didn't have write permission for.

Now the write permission on WebDAV paths /impex and /impex/src is strictly interpreted as write to that folder but not to any subfolders. This new stricter check is consistent with the check for single files. For each extracted file, the system checks if the user has write permission to that location.

How: Make sure WebDAV users have write permission to all folders that a WebDAV unzip must write to. If necessary, grant users write permission to WebDAV path /impex/\* or /impex/src/foldername/\*. Note the use of the wildcard \* in these paths. You can also move the zip archive to a more suitable location, or use client ID authentication if more appropriate.

To help you identify if the new stricter permission check affects you, we introduced a new log message to the security logs in Release 20.4. An example of the new log message is as follows: \[2020-03-12 09:11:45.764 GMT\] \[DW-SEC\] User: 'johndoe' (Sites), IP: 136.147.56.1, \[InvalidZipFileEntry\] : No permission to extract \[src/instance/sample.zip\] of \[test.zip\] to \[/Sites/impex\] (in IMPEX)