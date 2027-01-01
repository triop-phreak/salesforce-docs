---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 268d7cb8d760a95f1acdac876055fc4a604414734a7ba25146d2fb5e0859f180
title: AppServer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_appserver.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_appserver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 133b2b4af02e3b5a3f58242c7c6bf71bda789b439400f84659d9b2599f12c998
description: Review the new B2C Commerce AppServer feature in the 20.6 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# AppServer

Review the new B2C Commerce AppServer feature in the 20.6 release.

- **[Verify User Permissions for New Stricter WebDAV Zip Check](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7623312_webdav_perms_la.htm&release=264.0.0&type=5)**  
    B2C Commerce supports an extension to the WebDAV protocol that allows a client to pack files and folders into a zip archive at the server. With this release, the permission check for creating WebDAV zip archives is stricter.
- **[Set Access Restrictions for Uploading Code by August 1, 2020](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7718774_access_restrictions_la.htm&release=264.0.0&type=5)**  
    For security reasons, you must disallow code uploads to production instances and require a client certificate for code uploads to staging instances. We mandated this configuration by April 1, 2020, but did not start proactive enforcement because of COVID-19. As of August 1, 2020, we will start proactive enforcement.