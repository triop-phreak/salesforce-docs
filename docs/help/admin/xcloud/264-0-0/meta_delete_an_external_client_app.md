---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8d6a3bb9c13668df4c2330f4963e225d6c10b4bd6356d09302aef4ddf362b2b
title: Delete an External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/meta_delete_an_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.meta_delete_an_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2a1460f2c729a2a8885dabd3d8dc6e7e16ae91ecf1f2293b41fe2af0e410c81
description: Delete the external client app from the source org.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Delete an External Client App

Delete the external client app from the source org.

Delete the package.xml manifest file.

```
sfdx force:source:delete -p force-app/main/default/externalClientApps -u johndoe@example.com
```