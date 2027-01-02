---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76bdd82d96e2985bd6b31334c14a2aafb89fa81953d930040197b2db5a466ebe
title: Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/reference/version-object.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/version-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fbed2728314493ce6faf21e24f62f9d1ba98d748ec44646dc69889ae46991ec
products:
  - Salesforce Platform
---

# Version

The Version object is a JSON-formatted object containing context information about the version of Salesforce running on the server.

|Field|Description|
|-----|-----------|
|`api`|The API version of the server.|
|`season`|The season of the release running on the server.|

The following code snippet shows an example of the Version object.

```nolang
"version": 
{ 
    "api": "68.0", 
    "season": "WINTER" 
}

```

**See Also**  


-   [Environment](https://developer.salesforce.com/docs/platform/canvas-framework/guide/environment-object.md)

